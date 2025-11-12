<?php

namespace App\Http\Controllers\Api\Auth;

use App\Http\Controllers\Controller;
use App\Models\RefreshToken;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Tymon\JWTAuth\Facades\JWTAuth;

class AuthController extends Controller
{
    public function __construct(){
        $this->middleware('auth:api', ['except' => ['login', 'register', 'refresh']]);
    }
    public function register(Request $request): JsonResponse{
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => "required|string|email|max:255|unique:users",
            'password' => 'required|string|min:6|confirmed',
            'phone' => 'nullable|string|max:15',
        ]);

        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => bcrypt($data['password']),
            'phone' => $data['phone'] ?? null,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'User registered successfully',
            'user' => $user
        ]);
    }

    public function login(Request $request){
        $request->validate([
            'email' => "required|string|email",
            'password' => 'required|string',
        ]);

        $credentials = $request->only('email', 'password');
        

        if (! $accessToken = auth()->attempt($credentials)) {
            return response()->json(['success' => false, 'message' => 'Invalid Credentials'], 401);
        }

        // generate refresh token and set it in HttpOnly cookie
        $refreshToken = Str::random(64);

        // create refresh token to database
        RefreshToken::create([
            'user_id' => auth()->id(),
            'token' => hash('sha256', $refreshToken),
            'device' => $request->header('User-Agent'),
            'ip_address' => $request->ip(),
            'expires_at' => now()->addDays(7), // 7 days expiration
        ]);

        
        $cookie = cookie(
            'refresh_token',
            $refreshToken,
            60 * 24 * 7, // 7 days
             '/',
            null,
            env('APP_ENV') === 'production',
            true, // HttpOnly
            false, // Raw
            'Lax' // SameSite policy
        );

        $user = auth()->user()->only('id', 'name', 'email', 'phone', 'role');

        return response()->json([
            'success' => true,
            'access_token' => $accessToken,
            'token_type' => 'Bearer',
            'expires_in' => auth()->factory()->getTTL() * 60, // in seconds
            'user' => $user
        ])->withCookie($cookie);
    }

    public function refresh(Request $request){
        $token = $request->cookie('refresh_token');

        if(!$token){
            return response()->json([
                'success' => false,
                'message' => 'No refresh token provided'
            ], 401);
        }

        $hashed = hash('sha256', $token);
        $refresh = RefreshToken::where('token', $hashed)
            ->where('expires_at', '>', now())
            ->first();

        if(!$refresh){
            return response()->json([
                'success' => false,
                'message' => 'Invalid or expired refresh token'
            ], 401);
        }

        $user = $refresh->user;

        // generate new access token
        $accessToken = auth()->login($user);

        return response()->json([
            'success' => true,
            'access_token' => $accessToken,
            'token_type' => 'Bearer',
            'expires_in' => auth()->factory()->getTTL() * 60, // in seconds
            'user' => $user
        ]); 
    }

    public function logout(Request $request){
        $token = $request->cookie('refresh_token');

        $hashed = hash('sha256', $token);

        if($token){
            RefreshToken::where('token', $hashed)->delete();
        }


        auth()->logout();

        $cookie = cookie()->forget('refresh_token');

        return response()->json([
            'success' => true,
            'message' => 'Successfully logged out'
        ])->withCookie($cookie);
    }

}