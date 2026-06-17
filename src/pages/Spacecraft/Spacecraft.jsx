import {useState, useEffect, useContext} from "react";
import {useNavigate, useParams} from "react-router-dom";

import styles from "./Spacecraft.module.css";
import {LoadingContext} from "../../context/LoadingProvider.jsx";
import SpaceTravelApi from "../../services/SpaceTravelApi.js";

function Spacecraft ()
{
  const [spacecraft, setSpacecraft] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const {id} = useParams();
  const {enableLoading, disableLoading} = useContext(LoadingContext);

  async function loadSpacecraft ()
  {
    const {data, isError} = await SpaceTravelApi.getSpacecraftById({id});

    if (isError)
    {
      setError("Unable to load spacecraft details.");
      return;
    }

    setSpacecraft(data);
  }

  useEffect(() =>
            {
              async function runLoad ()
              {
                enableLoading();
                await loadSpacecraft();
                disableLoading();
              }

              runLoad();
            },
            [id, enableLoading, disableLoading]
  );

  function handleClickOfBack ()
  {
    navigate(-1);
  }

  if (!spacecraft)
  {
    return <div>{error || "Loading spacecraft details..."}</div>;
  }

  return (
    <div className={styles["spacecraftDetails"]}>
      <button className={styles["button__back"]} onClick={handleClickOfBack}>
        Back 👈
      </button>

      <div className={styles["spacecraftDetails__header"]}>
        <h2>{spacecraft.name}</h2>
        <span>Capacity: {spacecraft.capacity}</span>
      </div>

      <div className={styles["spacecraftDetails__content"]}>
        <div className={styles["spacecraftDetails__imageContainer"]}>
          {
            spacecraft.pictureUrl
              ? <img src={spacecraft.pictureUrl} alt={spacecraft.name} />
              : <span className={styles["spacecraftDetails__image--default"]}>🚀</span>
          }
        </div>

        <div className={styles["spacecraftDetails__info"]}>
          <p>{spacecraft.description}</p>
          <p>Current location: Planet {spacecraft.currentLocation}</p>
        </div>
      </div>
    </div>
  );
}

export default Spacecraft;
