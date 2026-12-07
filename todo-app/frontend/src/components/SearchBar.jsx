import { Form } from "react-bootstrap";

// 50 pages search bar
function SearchBar({ value, setSearch }) {
  return (
    <Form.Control
    type="text"
    className="mb-3"
    placeholder="Search by title"
    value={value}
    onChange={(e) => {
      console.log(e.target.value, "value");
      // setSearch(e.target.value)
        setSearch(e.target.value)
      }}
    />
  );
}

export default SearchBar;
