import { CountUp } from './CountUp'

/** Display de piso estilo ascensor: sube contando hasta la cantidad de paradas. */
export function FloorIndicator({ paradas }: { paradas: number | string }) {
  return (
    <div className="floor-ind" aria-label={`${paradas} paradas`}>
      <span className="floor-ind-arrow" aria-hidden="true">
        ▲
      </span>
      <b className="floor-ind-num" aria-hidden="true">
        <CountUp value={paradas} duration={2400} />
      </b>
      <span className="floor-ind-label">paradas</span>
    </div>
  )
}
