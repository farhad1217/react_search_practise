import { useState, useEffect } from "react";

export default function Search() {
  const [search, setSerach] = useState("");
  const [data, setData] = useState([]);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);
  useEffect(() => {
    async function fetchData() {
      if (!debouncedSearch.trim()) {
        setData([]);
        return;
      }
      const res = await fetch(
        `https://dummyjson.com/recipes/search?q=${debouncedSearch}`,
      );
      const dataa = await res.json();
      const onlyName = (dataa.recipes || []).map((item) => item.name);
      setData(onlyName);
    }
    fetchData();
  }, [debouncedSearch]);
  let display = [];
  data.forEach((text, i) => {
    const s = debouncedSearch.trim();
    if (!s) return;
    let first = "";
    let searched = "";
    let last = "";
    if (s && text.toLowerCase().includes(s.toLowerCase())) {
      let index = text.toLowerCase().indexOf(s.toLowerCase());
      let len = s.length;
      first = text.slice(0, index);
      searched = text.slice(index, index + len);
      last = text.slice(index + len, text.length);
      display.push(
        <p key={`${text}-${i}`}>
          {first}
          <strong>{searched}</strong>
          {last}
        </p>,
      );
    }
  });

  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={(event) => setSerach(event.target.value)}
        placeholder="What you want to Search"
      />
      {display}
    </div>
  );
}
