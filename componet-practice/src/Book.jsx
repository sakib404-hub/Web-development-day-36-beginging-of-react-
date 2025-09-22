import './Book.css'

export default function Book(props) {
    // console.log(props)
    const { name, author, type } = props;
    return (
        <div className='book'>
            <p>
                <strong>Title :</strong>
                {name}
            </p>
            <p>
                <strong>Author : </strong>
                {author}
            </p>
            <p>
                <strong> Genre : </strong>
                {type}
            </p>
        </div>
    );
}