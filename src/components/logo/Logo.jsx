import Ride_Logo from '/Ride_Logo.svg' ;

function Logo() {
  return (
    <div className="flex shrink-0 items-center">
      <img alt="Your Company" src={Ride_Logo} className="h-12 w-auto" />
    </div>
  );
}

export default Logo;

// className="h-8 w-auto"
