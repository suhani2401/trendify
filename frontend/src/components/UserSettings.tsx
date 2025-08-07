import Button from "@/common/Button";
import { dispatchLogout } from "@/redux/dispatch/user.dispatch";

const UserSettings = () => {
  return (  
    <div>
      <Button type="button" value="Logout" onclick={() => dispatchLogout()} styles="bg-red-600 px-4 py-2 rounded" />
    </div>
  );
}
 
export default UserSettings;