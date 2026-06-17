import {useState, useContext} from "react";
import {useNavigate} from "react-router-dom";

import styles from "./SpacecraftBuild.module.css";
import {LoadingContext} from "../../context/LoadingProvider.jsx";
import SpaceTravelApi from "../../services/SpaceTravelApi.js";

function SpacecraftBuild ()
{
  const INITIAL_SPACECRAFT = {
    name: "",
    capacity: "",
    description: "",
    pictureUrl: ""
  };
  const [spacecraft, setSpacecraft] = useState(INITIAL_SPACECRAFT);
  const [errors, setErrors] = useState([]);
  const navigate = useNavigate();
  const {enableLoading, disableLoading} = useContext(LoadingContext);

  function handleChangeOfFormInput (event)
  {
    const {name, value} = event.target;

    setSpacecraft(prevSpacecraft => ({
      ...prevSpacecraft,
      [name]: value
    }));
  }

  async function handleSubmitOfForm (event)
  {
    event.preventDefault();

    const validationErrors = [];
    const capacity = Number(spacecraft.capacity);

    if (!spacecraft.name.trim())
    {
      validationErrors.push("Name is required.");
    }

    if (!spacecraft.capacity.toString().trim())
    {
      validationErrors.push("Capacity is required.");
    }
    else if (!Number.isInteger(capacity) || capacity <= 0)
    {
      validationErrors.push("Capacity must be a positive integer.");
    }

    if (!spacecraft.description.trim())
    {
      validationErrors.push("Description is required.");
    }

    if (validationErrors.length > 0)
    {
      setErrors(validationErrors);
      return;
    }

    setErrors([]);
    enableLoading();

    try
    {
      const {isError} = await SpaceTravelApi.buildSpacecraft({
        name: spacecraft.name.trim(),
        capacity,
        description: spacecraft.description.trim(),
        pictureUrl: spacecraft.pictureUrl.trim() || undefined
      });

      if (!isError)
      {
        navigate("/spacecrafts");
      }
    }
    finally
    {
      disableLoading();
    }
  }

  function handleClickOfBack (event)
  {
    event.preventDefault();
    navigate(-1);
  }

  return (
    <>
      <button
        className={styles["button__back"]}
        onClick={handleClickOfBack}
      >
        Back 👈
      </button>
      <div>
        <form onSubmit={handleSubmitOfForm}>
          <div className={styles["form"]}>
            <div className={styles["form__inputs"]}>
              <div className={styles["form__inputContainer"]}>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={spacecraft.name}
                  onChange={handleChangeOfFormInput}
                  autoComplete="off"
                />
              </div>

              <div className={styles["form__inputContainer"]}>
                <input
                  type="text"
                  name="capacity"
                  placeholder="Capacity"
                  value={spacecraft.capacity}
                  onChange={handleChangeOfFormInput}
                  autoComplete="off"
                />
              </div>

              <div className={styles["form__inputContainer"]}>
                <textarea
                  name="description"
                  placeholder="Description"
                  value={spacecraft.description}
                  onChange={handleChangeOfFormInput}
                />
              </div>

              <div className={styles["form__inputContainer"]}>
                <input
                  type="text"
                  name="pictureUrl"
                  placeholder="Picture URL"
                  value={spacecraft.pictureUrl}
                  onChange={handleChangeOfFormInput}
                  autoComplete="off"
                />
              </div>
            </div>

            <div className={styles["submitContainer"]}>
              <div className={styles["errorContainer"]}>
                {
                  errors.map((error, index) => <div
                    key={index}
                    className={styles["error"]}
                  >{error}</div>)
                }
              </div>

              <div className={styles["button__submit"]}>
                <button
                  type="submit"
                >
                  Build 🏗️
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}

export default SpacecraftBuild;
