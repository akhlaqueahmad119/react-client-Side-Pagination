import React from 'react';
import './style.css';

export default function App() {
  const [data, setData] = React.useState([]);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const perPageData = 2;
  const totalPage = Math.ceil(data.length / perPageData) || 1;
  const stateIndex = (currentPage - 1) * perPageData;
  const filteredData = data.slice(stateIndex, stateIndex + perPageData);

  React.useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const response = await fetch(
          'https://fake-json-api.mock.beeceptor.com/users'
        );
        if (!response.ok) throw Error('Getting Error from Server Side');
        const data1 = await response.json();
        setData(data1);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);
  return (
    <>
      {loading ? (
        <p>loading data....</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <div>
          <button
            disabled={currentPage === totalPage}
            onClick={() => setCurrentPage((pre) => pre + 1)}
          >
            Plus
          </button>
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((pre) => pre - 1)}
          >
            Minus
          </button>
          <p>
            {currentPage} of {totalPage}
          </p>
          {filteredData.map((item) => (
            <div key={item.id}>
              <h1>
                {item.id}. {item.company}
              </h1>
              <h3>{item.email}</h3>
              <h4>{item.phone}</h4>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
