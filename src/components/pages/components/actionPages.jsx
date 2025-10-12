import React, { useState } from "react";

const ActionPages = ({ currentPage, numPages, setCurrentPage, setPage }) => {
  const [inputPage, setInputPage] = useState(currentPage);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      const newPage = currentPage - 1;
      setCurrentPage(newPage);
      setPage(newPage);
      setInputPage(newPage);
      scrollTop();
    }
  };

  const handleNext = () => {
    if (currentPage < numPages) {
      const newPage = currentPage + 1;
      setCurrentPage(newPage);
      setPage(newPage);
      setInputPage(newPage);
      scrollTop();
    }
  };

  const handleFirst = () => {
    setCurrentPage(1);
    setPage(1);
    setInputPage(1);
    scrollTop();
  };

  const handleLast = () => {
    setCurrentPage(numPages);
    setPage(numPages);
    setInputPage(numPages);
    scrollTop();
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    if (value === "") {
      setInputPage("");
      return;
    }
    const num = Math.max(1, Math.min(numPages, Number(value)));
    setInputPage(num);
  };

  const handleInputSubmit = (e) => {
    e.preventDefault();
    if (inputPage !== "") {
      setCurrentPage(inputPage);
      setPage(inputPage);
      scrollTop();
    }
  };

  const getPages = () => {
    const pagesToShow = 3;
    let start = Math.max(currentPage - 1, 1);
    let end = Math.min(start + pagesToShow - 1, numPages);
    if (end - start + 1 < pagesToShow) {
      start = Math.max(end - pagesToShow + 1, 1);
    }
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  return (
    <div className="flex flex-col items-center gap-2 pt-2">
      {/* Paginador */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="page-btn"
          onClick={handleFirst}
          disabled={currentPage === 1}
        >
          «
        </button>

        <button
          type="button"
          className="page-btn"
          onClick={handlePrev}
          disabled={currentPage === 1}
        >
          ‹
        </button>

        <div className="flex gap-2 text-sm md:text-base">
          {getPages().map((page) => (
            <button
              key={page}
              type="button"
              className={`page-number ${
                currentPage === page ? "active-page" : ""
              }`}
              onClick={() => {
                setCurrentPage(page);
                setPage(page);
                setInputPage(page);
                scrollTop();
              }}
            >
              {page}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="page-btn"
          onClick={handleNext}
          disabled={currentPage === numPages}
        >
          ›
        </button>

        <button
          type="button"
          className="page-btn"
          onClick={handleLast}
          disabled={currentPage === numPages}
        >
          »
        </button>
      </div>

      {/* Input editable de página */}
      <form
        onSubmit={handleInputSubmit}
        className="flex items-center gap-1 text-sm md:text-base pt-2"
      >
        <span>Página</span>
        <input
          type="number"
          min={1}
          max={numPages}
          value={inputPage}
          onChange={handleInputChange}
          className="w-10 border rounded-md text-center"
        />
        <span>de {numPages}</span>
        <button
          type="submit"
          className="page-btn-go "
        >
          Ir
        </button>
      </form>
    </div>
  );
};

export default ActionPages;
