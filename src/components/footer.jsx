import { useLenguaje } from "../hooks/useLenguaje";

const Footer = () => {
  const { dataLenguaje, lenguaje } = useLenguaje();
  return (
<footer className=" bottom-0 mt-auto border-t px-10 py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
        <div  className="text-center md:text-left">
          <p className="text-sm">{dataLenguaje["footer"]["copyright"]}</p>
          <small>{dataLenguaje["footer"]["copyright-text"][lenguaje]}</small>
        </div>
        <div className="flex items-center gap-4">
          {/* GitHub */}
          <a
            href="https://github.com/UreckChan/TheSimpsonsUniverse"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-500 transition-colors"
          >
            <svg
              className="h-6 w-6"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2C6.48 2 2 6.58 2 12.26C2 16.86 5.06 20.74 9.26 21.98C9.86 22.08 10.08 21.73 10.08 21.42C10.08 21.15 10.07 20.43 10.06 19.46C7.12 20.17 6.48 18.41 6.48 18.41C5.95 17.05 5.12 16.68 5.12 16.68C3.97 15.9 5.21 15.92 5.21 15.92C6.48 16.02 7.15 17.24 7.15 17.24C8.29 19.17 10.12 18.63 10.84 18.33C10.94 17.51 11.26 16.96 11.62 16.65C8.93 16.34 6.07 15.34 6.07 10.92C6.07 9.7 6.5 8.73 7.22 7.99C7.1 7.68 6.73 6.49 7.32 4.88C7.32 4.88 8.27 4.56 10.05 5.77C10.95 5.51 11.93 5.38 12.91 5.38C13.89 5.38 14.87 5.51 15.77 5.77C17.55 4.56 18.5 4.88 18.5 4.88C19.09 6.49 18.72 7.68 18.6 7.99C19.32 8.73 19.75 9.7 19.75 10.92C19.75 15.35 16.88 16.33 14.19 16.64C14.62 17 15 17.71 15 18.78C15 20.29 14.98 21.43 14.98 21.42C14.98 21.73 15.2 22.08 15.8 21.98C20 20.74 23.06 16.86 23.06 12.26C23.06 6.58 18.52 2 12.99 2H12Z"></path>
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/uriel-gomez-becerril"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-500 transition-colors"
          >
            <svg
              className="h-6 w-6"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17.34V10.67H5.67V17.34H8.34M7 9.5C7.83 9.5 8.5 8.83 8.5 8S7.83 6.5 7 6.5 5.5 7.17 5.5 8 6.17 9.5 7 9.5M18.33 17.34V13.5C18.33 11.5 17.83 10.33 15.67 10.33C14.54 10.33 13.83 11 13.54 11.59H13.5V10.67H10.83V17.34H13.58V13.83C13.58 12.96 13.75 12.13 14.75 12.13C15.73 12.13 15.75 13.05 15.75 13.89V17.34H18.33Z"></path>
            </svg>
          </a>

          {/* Portafolio */}
          <a
            href="https://ureckchan.github.io/Portfolio/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-500 transition-colors"
          >
          <svg
            className="h-6 w-6"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" />
          </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
