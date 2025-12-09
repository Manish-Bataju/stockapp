

export const Testing = () => {

   const role = {
  admin: () => "i am an Admin",
  assistant: ()=> "i am an assistant",
  manager: ()=> "i am a Manager",
  default: ()=> " i am a Staff",
 };

  const currentRole1 = "admin";
  const currentRole2 = "assistant";
  const currentRole3 = "manager";
  const currentRole4 = "staff";

  return (
    <div>
        <p> {(role[currentRole1] || role.default)()}</p>
        <p> {(role[currentRole2] || role.default)()} </p>
        <p> {(role[currentRole3] || role.default)()}</p>
        <p> {(role[currentRole4] || role.default)()} </p>
    </div>
  )
}


