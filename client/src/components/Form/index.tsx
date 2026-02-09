import Button from "../Button";

function Form(){
    return <>
        <form>
          <div className="mb-6">
              <input type="email" id="roomid" className="bg-neutral-secondary-medium border  border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Enter Room ID (5 characters)" required />
          </div> 
          <div className="mb-6">
              <input type="password" id="username" className="bg-neutral-secondary-medium border   border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Enter Username (max 10 characters)" required />
          </div> 
            <Button type="Join Room" />
            <Button type="Create Room" />
        </form>
    </>
}

export default Form;