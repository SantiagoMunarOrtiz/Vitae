import Link from 'next/link';
import Image from 'next/image';
import Button from '../components/Button';



const Hero = () => {
  return (
    <section className="max-container padding-container flex flex-col gap-20 py-10 pb-32 md:gap-28 lg:py-20 xl:flex-row">
      <div className="hero-map"/>

      <div className="relative z-20 flex flex-1 flex-col xl:w-1/2">
        <h1 className="bold-52 lg:bold-88">Videcol</h1>
        <p className="regular-16 mt-6 text-gray-30 xl:max-w-[520px]">
          En Videcol, nos enorgullecemos de ofrecer productos ecológicos de alta calidad que respetan y preservan nuestro medio ambiente. Creemos que cada elección que haces puede marcar una diferencia, y estamos aquí para proporcionarte alternativas sostenibles que se alineen con tus valores y estilo de vida.
        </p>

        <div className="my-11 flex flex-wrap gap-5">
          <div className="flex items-center gap-2">
            {Array(5).fill(1).map((_, index) => (
              <Image 
                src="/star.svg"
                key={index}
                alt="star"
                width={24}
                height={24}
              />
            ))}
          </div>

          <p className="bold-16 lg:bold-20 text-blue-70">
            798
            <span className="regular-16 lg:regular-20 ml-1">Excellent Reviews</span>
          </p>
        </div>

        <div className="flex flex-col w-full gap-3 sm:flex-row">
          <Link href="http://localhost:3000">
            <Button 
              type="button" 
              title="Nuestros productos" 
              variant="btn_green" 
            />
          </Link>
          <Link href="https://wa.me/message/4NQBLO5SLMVWN1">
            <Button 
              type="button" 
              title="Contáctanos" 
              icon="/logo.jpg"
              variant="btn_white_text" 
            />
          </Link>
        </div>

      </div>

      <div className="relative flex flex-1 items-start">
        <div className="relative z-20 flex w-[268px] flex-col gap-8 rounded-3xl bg-green-90 px-7 py-8">
          <div className="flex flex-col">
            <div className="flexBetween">
              <p className="regular-16 text-gray-20">Location</p>
              <Image src="/close.svg" alt="close" width={24} height={24} />
            </div>
            <p className="bold-20 text-white">Bogotá, Colombia</p>
          </div>

          <div className="flexBetween">
            <div className="flex flex-col">
              <p className="regular-16 block text-gray-20">Barrio</p>
              <p className="bold-20 text-white">Ciudad Jardín Norte</p>
            </div>
            <div className="flex flex-col">
              <p className="regular-16 block text-gray-20">Localidad</p>
              <p className="bold-20 text-white">Suba</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
