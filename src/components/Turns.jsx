import { TURNS } from '../helpers/constants'

export default function Turns({ currentTurn }) {
    return (
        <div className='turns'>
            <div className={currentTurn === TURNS.X ? 'isSelected' : ''}>{TURNS.X}</div>
            <div className={currentTurn === TURNS.O ? 'isSelected' : ''}> {TURNS.O}</div>
        </div >
    )
}
