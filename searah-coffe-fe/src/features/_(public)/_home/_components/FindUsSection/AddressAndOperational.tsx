const AddressAndOperational = () => {
  return (
    <section className="mt-40 flex flex-col items-start gap-5 sm:flex-row sm:gap-0">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1529.2081539359583!2d106.8108800056159!3d-6.227395897975645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f157559c00ed%3A0xd54260c926073fad!2sSEDJUK%20BAKMI%20%26%20KOPI%20SCBD!5e0!3m2!1sid!2sid!4v1761763843087!5m2!1sid!2sid"
        // width="400"
        // height="300"
        style={{ border: 0 }}
        allowFullScreen
        loading="eager"
        referrerPolicy="no-referrer-when-downgrade"
        className="find_us_section_address_map z-[2] order-last h-[350px] w-full ring ring-white sm:order-first sm:w-1/2"
      ></iframe>

      <div className="font-vcNudgeNormal space-y-8 p-5">
        <div>
          <h3 className="find_us_section_info mb-5 font-bold">Lokasi</h3>
          <p className="find_us_section_info">
            Jl. Senopati Raya No. 45 Kebayoran Baru, Jakarta Selatan DK Jakarta
            12190
          </p>
        </div>
        <div>
          <h3 className="find_us_section_info mb-5 font-bold">
            Jam Operasional
          </h3>

          <div className="space-y-2">
            {operationalTimes.map((time, i) => (
              <div
                key={i}
                className="find_us_section_info flex items-center justify-between"
              >
                <p>{time.day}</p>

                <p>{time.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const operationalTimes = [
  {
    day: "Senin - Jum'at",
    time: "07.00 - 22.00",
  },
  {
    day: "Sabtu - Minggu",
    time: "08.00 - 00.00",
  },
];

export default AddressAndOperational;
