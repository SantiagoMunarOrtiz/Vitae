import Image from 'next/image'
import React from 'react'

const Guide = () => {
  return (
    <section className="flexCenter flex-col">
      <div className="padding-container max-container w-full pb-24">
        
        <p className="uppercase regular-18 -mt-2 mb-4 text-green-50 text-4xl">
        innovacion 
        </p>
        <div className="flex flex-wrap justify-between gap-5 lg:gap-10">
          <h2 className="bold-40 lg:bold-64 xl:max-w-[390px]">Ecológica para un Futuro Sostenible</h2>
          <p className="regular-16 text-gray-30 xl:max-w-[520px]">En Videcol, promovemos la importancia de cuidar el medio ambiente enseñando que cada acción cuenta para proteger nuestros recursos naturales, reducir la contaminación, fomentar la biodiversidad y combatir el cambio climático. Utilizando productos ecológicos y biodegradables, no solo preservamos la naturaleza para futuras generaciones, sino que también contribuimos a una economía sostenible. Al elegir prácticas de consumo responsable, como el uso de energías renovables y el apoyo a la agricultura local, ayudamos a mantener un equilibrio ecológico y a proteger la salud de nuestro planeta y sus habitantes. En Videcol, cada pequeño esfuerzo se suma a un impacto positivo significativo.</p>
        </div>
      </div>

      <div className="flexCenter max-container relative w-full">
        <Image 
          src="/boat.png"
          alt="boat"
          width={1440}
          height={580}
          className="w-full object-cover object-center 2xl:rounded-5xl"
        />

        <div className="absolute flex bg-white py-8 pl-5 pr-7 gap-3 rounded-3xl border shadow-md md:left-[5%] lg:top-20">
          <Image 
            src="/meter.svg"
            alt="meter"
            width={16}
            height={158}
            className="h-full w-auto"
          />
          <div className="flexBetween flex-col">
            <div className='flex w-full flex-col'>
              <div className="flexBetween w-full">
                <p className="regular-16 text-gray-20">Descomposición-</p>
                <p className="bold-16 text-green-50">6meses</p>
              </div>
              <p className="bold-20 mt-2">Bolsas Compostables</p>
            </div>

            <div className='flex w-full flex-col'>
              <p className="regular-16 text-gray-20">Bolsas de Almidon de maiz</p>
              <h4 className="bold-20 mt-2 whitespace-nowrap">Bolsas de Yuca</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Guide