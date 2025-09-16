import React, { useEffect, useState } from "react";

type LoungeEntry = {
  LNG_ID: number;
  LNTY_DESC: string;
  LNTY_ID: number;
  LNG_DOC_NO: string | null;
  REG_KODE: string;
  LNG_DATE: string;
  STN_CODE: string;
  INVITATION_SRC: string;
  MSHIP_CODE: string | null;
  MSHIP_NO: string | null;
  INVITATION_NO: string | null;
  FROM_JCC_SCH: string;
  FSD_ID: number | null;
  FSD_NO: string | null;
  FSD_SCH_TIME: string | null;
  FSD_STATUS: string | null;
  AL_CAT_ID: number | null;
  SITE_ID: number;
  PAX_NAME: string;
  PAX_SEAT_NO: string;
  PAX_CLASS: string;
  PAX_STATUS: string;
  NUM_GUEST: number;
  GUEST1_NAME: string | null;
  GUEST1_SEAT_NO: string | null;
  GUEST1_CLASS: string | null;
  GUEST1_STATUS: string | null;
  GUEST2_NAME: string | null;
  GUEST2_SEAT_NO: string | null;
  GUEST2_CLASS: string | null;
  GUEST2_STATUS: string | null;
  REMARKS: string | null;
  LNG_STATUS: string;
  CREATED_ON: string;
  INT_OR_DOM: string;
  DELAY_PAX: string;
  JABS: string;
  AGENT: string;
  DOUBLE: string;
  RNUM: number;
};

const LoungeTable: React.FC = () => {
  const [data, setData] = useState<LoungeEntry[]>([]);
  const [loading, setLoading] = useState(true);

  // Pagination state
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Search state
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/lounge-entry?page=1&limit=100")
      .then((res) => res.json())
      .then((result) => {
        setData(result.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ textAlign: "center", color: "black" }}>Loading...</p>;

  // Filter data by search
  const filteredData = data.filter((row) =>
    Object.values(row).some(
      (val) =>
        val &&
        val.toString().toLowerCase().includes(search.toLowerCase())
    )
  );

  // Pagination slice
  const paginatedData = filteredData.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", background: "#fff", color: "#d5c9c9ff" }}>
      {/* Search box */}
      <input
        type="text"
        placeholder="🔍 Search..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1); // reset ke page 1 setiap search
        }}
        style={{
          marginBottom: "15px",
          padding: "10px",
          width: "300px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          outline: "none",
          fontSize: "14px",
          color: "#efe7e7ff",
        }}
      />

      <div style={{ overflowX: "auto", maxHeight: "70vh" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "13px",
            border: "1px solid #ddd",
            background: "#fff",
            color: "#000",
          }}
        >
          <thead style={{ background: "#1976d2", color: "#fff", position: "sticky", top: 0 }}>
            <tr>
              {Object.keys(paginatedData[0] || {}).map((col) => (
                <th
                  key={col}
                  style={{
                    padding: "10px",
                    textAlign: "left",
                    borderBottom: "1px solid #ddd",
                    whiteSpace: "nowrap",
                  }}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, rowIndex) => (
              <tr
                key={row.LNG_ID}
                style={{
                  background: rowIndex % 2 === 0 ? "#f9f9f9" : "#fff",
                  transition: "0.2s",
                  color: "#000",
                }}
              >
                {Object.values(row).map((val, idx) => (
                  <td
                    key={idx}
                    style={{
                      padding: "8px",
                      borderBottom: "1px solid #eee",
                      color: "#000",
                    }}
                  >
                    {val !== null
                      ? typeof val === "string" && val.includes("T")
                        ? new Date(val).toLocaleString()
                        : val.toString()
                      : ""}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination controls */}
      <div
        style={{
          marginTop: "15px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "14px",
          color: "#000",
        }}
      >
        <span>
          Page {page} of {Math.ceil(filteredData.length / rowsPerPage) || 1}
        </span>
        <div>
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            style={{
              marginRight: "8px",
              padding: "6px 12px",
              borderRadius: "5px",
              border: "1px solid #1976d2",
              background: page === 1 ? "#ccc" : "#1976d2",
              color: "#fff",
              cursor: page === 1 ? "not-allowed" : "pointer",
            }}
          >
            Prev
          </button>
          <button
            onClick={() =>
              setPage((p) =>
                p < Math.ceil(filteredData.length / rowsPerPage) ? p + 1 : p
              )
            }
            disabled={page === Math.ceil(filteredData.length / rowsPerPage)}
            style={{
              padding: "6px 12px",
              borderRadius: "5px",
              border: "1px solid #1976d2",
              background:
                page === Math.ceil(filteredData.length / rowsPerPage)
                  ? "#ccc"
                  : "#1976d2",
              color: "#fff",
              cursor:
                page === Math.ceil(filteredData.length / rowsPerPage)
                  ? "not-allowed"
                  : "pointer",
            }}
          >
            Next
          </button>
        </div>
        <select
          value={rowsPerPage}
          onChange={(e) => {
            setRowsPerPage(Number(e.target.value));
            setPage(1);
          }}
          style={{
            padding: "6px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            color: "#000",
          }}
        >
          {[5, 10, 20, 50].map((size) => (
            <option key={size} value={size}>
              {size} rows
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default LoungeTable;
