import { useSelector } from "react-redux";
import type { Users } from "../../interfaces";
import { NavLink } from "react-router-dom";
import { ROUTES } from "../../constant/routesPath";

const Sidebar = () => {
  const loggedInUser = useSelector((state: Users) => state.loggedInUser);
  console.log(loggedInUser);
  return (
    <div className="w-1/5 bg-amber-100 flex flex-col justify-center items-center">
      <div className="profile">
      {!loggedInUser.profile && (
        <>
            <img
              className="rounded-full size-20"
          src="https://res.cloudinary.com/dafro9byb/image/upload/v1753800126/default_aclgor.jpg"
          alt="Profile"
        />
          <p>{loggedInUser.username}</p>
        </>
      )}
      </div>
      <div className="navbar">
        <nav className="flex flex-col justify-center items-start">
          <NavLink to={ROUTES.FEED.path}>New Feed</NavLink>
          <NavLink to={ ''}>Messages</NavLink>
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
