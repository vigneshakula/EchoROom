type BtnType = {
    type:string
    click:()=>void|Promise<void>
}
function Button(props:BtnType){
    const type = props.type;
    return (<div onClick={props.click} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded text-center mb-4">
        {type}
    </div>)
}

export default Button;