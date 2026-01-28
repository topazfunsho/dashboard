import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX } from "@fortawesome/free-solid-svg-icons";

function Notification({ onClose }) { 
  return (
    <div className="absolute top-0 right-0 bg-gray-950/50 w-full h-screen">
      <div className="absolute right-0 w-70 p-5 bg-white h-screen">
        <div>
          <FontAwesomeIcon onClick={onClose} icon={faX} className="cursor-pointer text-lg mr-2 hover:rotate-180" />
        </div>

        {/* notification details  */}
        <div>
          <p className="py-5 cursor-pointer border-b border-gray-200 w-full">yellow crump</p>
          <p className="py-5 cursor-pointer border-b border-gray-200 w-full">yellow crump</p>
          <p className="py-5 cursor-pointer border-b border-gray-200 w-full">yellow crump</p>
        </div>
      </div>
    </div>
  );
}

export default Notification;
