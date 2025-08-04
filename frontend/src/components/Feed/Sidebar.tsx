import { useSelector } from "react-redux";
import type { UsersSlice } from "@/interfaces";
import { NavLink } from "react-router-dom";
import { ROUTES } from "@/constant/routesPath";
import {
  Film,
  Users,
  MessageCircleMore,
  UserPen,
  Settings,
  PlusSquare,
} from "lucide-react";
import CreateStory from "../Story/CreateStory";

const Sidebar = (props: {
  onCreate:  (formData: FormData) => void;
  popupOpen: boolean;
  setPopupOpen: (open: boolean) => void;
}) => {
  const loggedInUser = useSelector((state: UsersSlice) => state.loggedInUser);

  const navLinks = [
    { to: ROUTES.FEED.path, label: "New Feed", icon: <Film /> },
    {
      to: ROUTES.MESSAGES.path,
      label: "Messages",
      icon: <MessageCircleMore />,
    },
    { to: ROUTES.FRIENDS.path, label: "Friends", icon: <Users /> },
    {
      to: ROUTES.PROFILE.path,
      label: "Profile",
      icon: <UserPen />,
    },
    { to: ROUTES.SETTINGS.path, label: "Settings", icon: <Settings /> },
  ];
  return (
    <div className="w-1/5 flex flex-col items-center p-7 gap-10">
      <div className="relative profile flex flex-col justify-center items-center">
        <PlusSquare
          className="absolute bottom-6 right-4 fill-blue-600 text-white cursor-pointer"
          onClick={() => props.setPopupOpen(true)}
        />
        <img
          className="rounded-full size-20 p-1 outline-2 outline-black/50"
          src={loggedInUser.profile?.media_url}
          alt="Profile"
        />
        <p className="mt-2">
          {loggedInUser.fname} {loggedInUser.lname}
        </p>
        <p className="text-black/40">@{loggedInUser.username}</p>
      </div>
      {props.popupOpen && (
        <div className="fixed inset-0 backdrop-blur-xs z-50 flex items-center justify-center">
          <div className="relative">
            <div
              className="absolute top-1 right-3 text-3xl cursor-pointer font-bold text-black/30 z-10"
              onClick={() => props.setPopupOpen(false)}
            >
              &times;
            </div>
            <CreateStory
              onCreate={(formData: FormData) =>
                props.onCreate(formData)
              }
            />
          </div>
        </div>
      )}
      <div className="navbar w-full">
        <nav className="flex flex-col justify-center items-start gap-5">
          {navLinks.map((nav, index) => (
            <NavLink
              key={index}
              to={nav.to}
              className={({ isActive }) =>
                `flex items-center gap-2 w-full px-4 py-2 rounded-lg transition-colors duration-300 ${
                  isActive
                    ? "bg-black text-white"
                    : "hover:text-white hover:bg-black"
                }`
              }
            >
              {nav.icon}
              {nav.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
