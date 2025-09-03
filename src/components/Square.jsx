
export default function Square({ index, value, handleTurns }) {
    return (
        <div className="square" onClick={() => handleTurns(index)}>
            {value}
        </div>
    )
}
