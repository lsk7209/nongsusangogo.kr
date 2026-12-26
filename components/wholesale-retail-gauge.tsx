export function WholesaleRetailGauge({ value }: { value: number }) {
  const bounded = Math.min(Math.max(value, 0), 100);

  return (
    <div>
      <div className="gauge" aria-label="wholesale retail gauge">
        <span className="gauge-marker" style={{ left: `${bounded}%` }} />
      </div>
      <p>도매와 소매 자료의 기준이 맞는지 확인되기 전에는 참고 지표만 표시합니다.</p>
    </div>
  );
}

