export default function List({names}){
  return(
    <ul>
        {names.map((name)=> {
            return (
                <ul>
                    <li key={name}>{name}</li>
                </ul>
            )
        })}
    </ul>
  )
}