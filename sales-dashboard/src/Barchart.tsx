type Props={
    data: Record<string,number>;
    width?: number;
    height?: number;
};
export default function BarChart({data, width= 500,height=250}: Props){
    const entries =Object.entries(data);
    if(entries.length === 0) return <p>No data on the chart</p>;
    const max=Math.max(...entries.map(([,value])=>value));
    const padding= 40;
    const chartHeight=height - padding*2;
    const slotWidth=(width- padding*2)/entries.length;
    const barWidth= slotWidth*0.7;

    return(
        <svg viewBox={`0 0 ${width} ${height}`} width="100%" role="img" aria-label="Bar chart">
      {entries.map(([label, value], i) => {
        const barHeight = (value / max) * chartHeight;
        const x = padding + i * slotWidth + (slotWidth - barWidth) / 2;
        const y = height - padding - barHeight;
        return (
          <g key={label}>
            <rect x={x} y={y} width={barWidth} height={barHeight} fill="#2563eb" />
            <text x={x + barWidth / 2} y={y - 6} textAnchor="middle" fontSize="12">
              {value.toLocaleString()}
            </text>
            <text x={x + barWidth / 2} y={height - padding + 18} textAnchor="middle" fontSize="12">
              {label}
            </text>
          </g>
        );
      })}
    </svg>
    )
};
