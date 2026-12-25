import { useEffect, useState } from "react";
import MentorCard from "./MentorCard";
import "./App.css";

const KEY = import.meta.env.VITE_DATA_API_KEY;
const URL =
  "https://apis.data.go.kr/B552735/kisedCertService01/getCorporateInformation01";

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch(
          `${URL}?serviceKey=${encodeURIComponent(KEY)}&page=1&perPage=9&returnType=json`
        );
        if (!res.ok) throw new Error(res.status);
        const data = await res.json();
        console.log(data);
        setItems(data.data || []);
      } catch (e) {
        setError("데이터를 불러오지 못했어요.");
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="container">
      <h1>창업기업 카드 목록</h1>
      {loading && <p>로딩 중...</p>}
      {error && <p>{error}</p>}
      <div className="card-grid">
        {items.map((item, i) => (
          <MentorCard
            key={i}
            name={item.ntrp_nm}
            category={item.ntrp_type_nm}
            bio={`확인서 만료일: ${item.confmdoc_expr_dt}`}
          />
        ))}
      </div>
    </div>
  );
}

export default App;