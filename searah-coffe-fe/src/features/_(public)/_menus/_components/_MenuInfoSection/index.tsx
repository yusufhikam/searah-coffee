import MenuInfoList from "./MenuInfoList";
import MenuInfoVideoPlay from "./VideoPlay";

export default function MenuInfoSection() {
  return (
    <section className="menu_info_section_wrapper py-10">
      <section className="flex flex-col items-start justify-between gap-y-10 sm:flex-row">
        <div className="menu_info_section_left">
          <h3 className="font-vcNudgeNormal px-5 text-5xl font-black uppercase">
            Ikuti Media sosial kami untuk selalu mendapatkan info terbaru
            seputar :
          </h3>

          <MenuInfoList className="hidden lg:block" />
        </div>

        <div className="relative order-first sm:order-last">
          <MenuInfoVideoPlay />
        </div>
      </section>

      <MenuInfoList className="lg:hidden" />
    </section>
  );
}
