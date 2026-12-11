import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Label, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import './Diagram.css';

const colors = ['var(--indigo)', 'var(--coral)', 'var(--indigo-deep)', 'var(--muted)', 'var(--line)'];

export function ProgressBar(props) {
  return (
    <div className="progress_bar">
      <div className="progress_bar_fill" style={{ width: props.value + '%' }} />
    </div>
  );
}

export function LineGraph(props) {
  return (
    <div className="graph">
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={props.data}>
          <XAxis dataKey="label" />
          <YAxis width={40} />
          <Tooltip />
          <Area dataKey="value" name="Total" stroke="var(--indigo)" strokeWidth={3} fill="var(--indigo)" fillOpacity={0.1} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function BarGraph(props) {
  return (
    <div className="graph">
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={props.data}>
          <XAxis dataKey="label" />
          <YAxis width={40} />
          <Tooltip />
          <Bar dataKey="value" name="Total" fill="var(--coral)" radius={7} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RankingGraph(props) {
  return (
    <div className="graph">
      <ResponsiveContainer width="100%" height={props.data.length * 44 + 20}>
        <BarChart data={props.data} layout="vertical">
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="label" width={130} />
          <Tooltip />
          <Bar dataKey="value" name="Total" fill="var(--indigo)" radius={7} barSize={14} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function DonutGraph(props) {
  let total = 0;
  const slices = [];
  for (let i = 0; i < props.data.length; i++) {
    total = total + props.data[i].value;
    slices.push({ label: props.data[i].label, value: props.data[i].value, fill: colors[i] });
  }

  return (
    <div className="graph">
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie data={slices} dataKey="value" nameKey="label" innerRadius={60} outerRadius={80}>
            <Label value={total} position="center" />
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RateGraph(props) {
  const slices = [
    { value: props.value, fill: 'var(--indigo)' },
    { value: 100 - props.value, fill: 'var(--line)' },
  ];

  return (
    <div className="graph">
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie data={slices} dataKey="value" innerRadius={60} outerRadius={80} startAngle={90} endAngle={-270}>
            <Label value={props.value + ' %'} position="center" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}