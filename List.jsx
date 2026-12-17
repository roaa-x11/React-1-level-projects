function List() {
  const names = [
    { id: 1, name: "john", age: 30 },
    { id: 2, name: "roaa", age: 25 },
    { id: 3, name: "aloe", age: 35 },
  ];


  const fil_age = names.filter(filt => filt.age < 31);
  

  const ListItems = fil_age.map((fil_age) => (
    <li key={fil_age.id}>
      {fil_age.id} :{fil_age.name} {fil_age.age}
    </li>
  ));

  return <ul>{ListItems}</ul>;
}

export default List;
