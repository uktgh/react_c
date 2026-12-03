import PropTypes from "prop-types";
import './List.css';

function List({
    category = "Category",
    items = [],
}) {
    // fruits.sort((a, b) => a.name.localeCompare(b.name)); // asc order by alphabetical order
    // fruits.sort((a, b) => b.name.localeCompare(a.name)); // des order by alphabetical order
    // fruits.sort((a, b) => a.calories - b.calories); // asc order by calories
    // fruits.sort((a, b) => b.calories - a.calories); // desc order by calories

    // const lowCalFruits = fruits.filter(fruit => fruit.calories < 100);
    // const HighCalFruits = fruits.filter(fruit => fruit.calories > 100);

    const listItems = items.map(
        item => <li key={item.id}>{item.name} - {item.calories} calories</li>
    );

    return (
        <>
            <h3 className="list-category">{category}</h3>

            <ul className="list-items">
                {listItems}
            </ul>
        </>
    );
}

List.propTypes = {
    category: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.shape({
        id: PropTypes.number,
        name: PropTypes.string,
        calories: PropTypes.number,
    }))
};

export default List;