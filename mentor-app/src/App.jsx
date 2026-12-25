import { useEffect, useState } from "react";
import MentorCard from "./MentorCard";

const KEY = import.meta.env.VITE_DATA_API_KEY;
const URL =
  "https://apis.data.go.kr/B552735/kisedCertService01/getCorporateInformation01";

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadData() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `${URL}?serviceKey=${encodeURIComponent(KEY)}&page=1&perPage=9&returnType=json`
      );
      if (!res.ok) throw new Error(res.status);
      const data = await res.json();
      setItems(data.data || []);
    } catch (e) {
      setError("데이터를 불러오지 못했어요");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">창업기업 카드 목록</h1>

      {loading && <p className="text-center">불러오는 중...</p>}

      {!loading && error && (
        <div className="text-center">
          <p className="mb-3">{error}</p>
          <button
            onClick={loadData}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            다시 시도
          </button>
        </div>
      )}

      {!loading && !error && items.length === 0 && (
        <p className="text-center">표시할 기업이 없어요</p>
      )}

      {!loading && !error && items.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, i) => (
            <MentorCard
              key={i}
              name={item.ntrp_nm}
              category={item.ntrp_type_nm}
              bio={`확인서 만료일: ${item.confmdoc_expr_dt}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;