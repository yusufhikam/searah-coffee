import { cn } from "@/lib/utils";

type DataNotFoundProps = {
  title: string;
  message: string;
  className?: string;
};

const DataNotFound = ({ title, message, className }: DataNotFoundProps) => {
  return (
    <div
      className={cn(
        "flex h-[70dvh] w-full items-center justify-center",
        className,
      )}
    >
      <div className="font-vcNudgeNormal text-searah-cream-500 bg-white px-10 py-5 text-center">
        <h2 className="font-zalandoSansExpanded mb-5 text-5xl font-black">
          OOPS !
        </h2>
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="mt-4">{message}</p>
      </div>
    </div>
  );
};

export default DataNotFound;
