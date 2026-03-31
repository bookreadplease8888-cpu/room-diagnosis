"use client";

import { useMemo, useState } from "react";
import type { Item, SetResult } from "@/lib/types";

type Props = {
  type: string;
  styleLabel: string;
  budget: number;
  floor: string;
  wall: string;
  selectedFurniture: string[];
  sets: SetResult[];
  popular: Item[];
  colorPriority: string[];
};

const floorLabel: Record<string, string> = {
  light: "明るい床",
  middle: "中間の床",
  dark: "暗い床",
};

const wallLabel: Record<string, string> = {
  white: "白系の壁",
  gray: "グレー系の壁",
  color: "色のある壁",
};

export default function ResultPageClient({ type, styleLabel, budget, floor, wall, selectedFurniture, sets, popular, colorPriority }: Props) {
  const [localBudget, setLocalBudget] = useState(budget);

  const shareUrl = useMemo(() => {
    const params = new URLSearchParams({
      budget: String(localBudget),
      floor,
      wall,
      furniture: selectedFurniture.join(","),
    });
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    return `${origin}/result/${type}?${params.toString()}`;
  }, [floor, localBudget, selectedFurniture, type, wall]);

  const updateUrl = () => {
    const params = new URLSearchParams({ budget: String(localBudget), floor, wall, furniture: selectedFurniture.join(",") });
    window.location.href = `/result/${type}?${params.toString()}`;
  };

  const shareToX = () => {
    const text = `あなたは「${styleLabel}タイプ」でした。\n部屋タイプ診断はこちら👇`;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`, "_blank");
  };

  const handleClick = async (id: string) => {
    await fetch("/api/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
  };

  return (
    <main className="container grid">
      <section className="panel hero">
        <span className="badge">結果</span>
        <h1>{styleLabel}風の部屋にする方法</h1>
        <p>
          あなたは「{styleLabel}タイプ」。{floorLabel[floor]}と{wallLabel[wall]}を考慮し、
          {colorPriority.map((color) => color).join(" / ")}系の色を優先して提案しています。
        </p>
        <div className="header-actions">
          <button className="button" onClick={shareToX}>Xでシェア</button>
          <button className="button secondary" onClick={updateUrl}>この条件で更新</button>
        </div>
      </section>

      <section className="panel section grid grid-2">
        <div>
          <h2>予算を変更</h2>
          <input className="input" type="number" min={1000} max={5000000} value={localBudget} onChange={(e) => setLocalBudget(Number(e.target.value))} />
          <p className="notice">※1,000円〜5,000,000円の範囲で入力できます。</p>
        </div>
        <div>
          <h2>選択条件</h2>
          <div className="tags">
            <span className="tag">{floorLabel[floor]}</span>
            <span className="tag">{wallLabel[wall]}</span>
            {selectedFurniture.map((item) => (
              <span key={item} className="tag">{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-2">
        {sets.map((set) => (
          <div className="panel section" key={set.name}>
            <span className="badge">{set.name}</span>
            <h2>{set.name}</h2>
            <p className="muted">{set.description}</p>
            <p><strong>合計 {set.total.toLocaleString()}円</strong> / 予算 {budget.toLocaleString()}円</p>
            <p className="notice">※表示金額は目安です。最新の価格・在庫・条件は各リンク先で確認してください。</p>
            <div className="product-grid">
              {set.items.map((item) => (
                <article key={item.id} className="product-card">
                  {item.image_url ? <img src={item.image_url} alt={item.title} /> : <div style={{ aspectRatio: "4 / 3", background: "#f4f5fb" }} />}
                  <div className="body">
                    <strong>{item.title}</strong>
                    <div className="small muted">{item.price.toLocaleString()}円</div>
                    <div className="tags">{item.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}</div>
                    <a
                      className="button"
                      href={item.affiliate_url || item.url || "#"}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => handleClick(item.id)}
                    >
                      ▶ 詳細を見る（PR）
                    </a>
                    <div className="notice">※金額は目安です。リンク先で確認してください。</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="panel section">
        <h2>人気商品</h2>
        <div className="product-grid">
          {popular.map((item) => (
            <article key={item.id} className="product-card">
              {item.image_url ? <img src={item.image_url} alt={item.title} /> : <div style={{ aspectRatio: "4 / 3", background: "#f4f5fb" }} />}
              <div className="body">
                <strong>{item.title}</strong>
                <div className="small muted">{item.price.toLocaleString()}円</div>
                <a
                  className="button secondary"
                  href={item.affiliate_url || item.url || "#"}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => handleClick(item.id)}
                >
                  ▶ 人気商品を見る（PR）
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel section">
        <h2>PRと免責事項</h2>
        <p className="notice">※本ページにはPR（アフィリエイトリンク）が含まれます。実際に選定したおすすめ商品を掲載しています。</p>
        <p className="notice">※金額は目安です。最新の価格・在庫・条件は各リンク先でご確認ください。</p>
      </section>

      <div className="sticky-cta">
        <a className="button" href="#">▶ おすすめを見る</a>
      </div>
      <div className="footer-space" />
    </main>
  );
}
