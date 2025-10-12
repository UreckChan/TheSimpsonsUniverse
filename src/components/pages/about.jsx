import { useLenguaje } from "../../hooks/useLenguaje";
import Template from "../template";

const About = () => {
  const { dataLenguaje, lenguaje } = useLenguaje();
  return (
    <Template>
    <main id="about-simpsons" className="settings-section about-section py-10 px-6 md:px-12 bg-background">
      

      <div className="mb-8 flex flex-col align-center justify-center gap-4">
<div className="flex flex-col md:flex-row items-center justify-center gap-6">
  <div className="relative aspect-square w-90 sm:w-120 md:w-200 lg:w-300 rounded-full bg-yellow-300 border-4 border-white shadow-lg overflow-hidden flex items-center justify-center">
    <img
      src={"./Logo.png" || "../../../assets/Logo.png"}
      alt="Logo"
      className="object-cover w-full h-full rounded-full"
    />
  </div>

  <div>
    <h2 className="title-section text-3xl mb-6">
      🍩{dataLenguaje["about"]["title"][lenguaje]}
    </h2>

    <h2 className="font-semibold mt-4">
      {dataLenguaje["about"]["author"][lenguaje]}
    </h2>
    <h3>
      <strong>{dataLenguaje["name"]}</strong>
      <br />
      🔗
      <a
        href={
          dataLenguaje["portfolio"] ||
          "https://ureckchan.github.io/Portfolio/"
        }
        className="links"
      >
        {dataLenguaje["about"]["portfolio"][lenguaje]}
      </a>
    </h3>

    <p className="mb-2 mt-4">
      {dataLenguaje["about"]["description1"][lenguaje]}
    </p>
    <p className="mb-2">
      {dataLenguaje["about"]["description2"][lenguaje]}
    </p>

    <h4 className="font-semibold mt-4">
      {dataLenguaje["about"]["main-features"][lenguaje]}
    </h4>
    <ul className="list-disc list-inside">
      {dataLenguaje["about"]["features-list"][lenguaje].map(
        (feature, index) => (
          <li key={index}>{feature}</li>
        )
      )}
    </ul>

    <h4 className="font-semibold mt-4">
      {dataLenguaje["about"]["technologies"][lenguaje]}
    </h4>
    <ul className="list-disc list-inside">
      {dataLenguaje["about"]["technologies-list"][lenguaje].map(
        (tech, index) => (
          <li key={index}>{tech}</li>
        )
      )}
    </ul>
  </div>
</div>




        <div>
                <h4 className="font-semibold mt-4">Fuente de datos</h4>
        <p>
         {dataLenguaje["about"]["data-source-description"][lenguaje]}  
          {dataLenguaje["about"]["data-source-description-2"][lenguaje]}<a href="https://github.com/Facug03" className="links">Facug03</a><br /> 
          {dataLenguaje["about"]["data-source-link"][lenguaje]}<a href="https://thesimpsonsapi.com" className="links">The Simpsons API</a>.
        </p>

        <h4 className="font-semibold mt-4">{dataLenguaje["about"]["license"][lenguaje]}</h4>
        <p>
          {dataLenguaje["about"]["license-text"][lenguaje]}
        </p>
        </div>
      </div>


    </main>
    </Template>
  );
};

export default About;
