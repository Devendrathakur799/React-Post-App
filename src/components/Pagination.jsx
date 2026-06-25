const Pagination = ({
  totalPosts,
  postsPerPage,
  currentPage,
  setCurrentPage,
}) => {
  const totalPages = Math.ceil(
    totalPosts / postsPerPage
  );

  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="pagination">
      <button
        disabled={currentPage === 1}
        onClick={() =>
          setCurrentPage(currentPage - 1)
        }
      >
        &laquo;
      </button>

      {pages.map((page) => (
        <button
          key={page}
          className={
            currentPage === page
              ? "active"
              : ""
          }
          onClick={() =>
            setCurrentPage(page)
          }
        >
          {page}
        </button>
      ))}

      <button
        disabled={
          currentPage === totalPages
        }
        onClick={() =>
          setCurrentPage(currentPage + 1)
        }
      >
        &raquo;
      </button>
    </div>
  );
};

export default Pagination;