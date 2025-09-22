import './Book.css'

export default function Movie({ name, director, genre }) {
    return (
        <div className='movie'>
            <p>
                <strong>Name : </strong>
                {name}
            </p>
            <p>
                <strong>Director : </strong>
                {director}
            </p>
            <p>
                <strong>Genre : </strong>
                {genre}
            </p>
        </div>
    );
}