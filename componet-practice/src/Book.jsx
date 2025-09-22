import './Book.css'

export default function Book(props) {
    // console.log(props)
    const { name, author, type } = props;
    return (
        <div className='book'>
            <p>
                <strong>Title : {name}</strong>
            </p>
            <p>
                <strong>Author : {author}</strong>
            </p>
            <p>
                <strong> Genre : {type}</strong>
            </p>
        </div>
    );
}