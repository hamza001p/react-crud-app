import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";

import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { userSchema } from "../validation/userSchema";

import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Button } from "primereact/button";
import { object } from "yup";

export default function AddEditUser({ toast }) {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(userSchema),
  });
  const onSubmit = async (data) => {
    console.log("SUBMIT DATA :", data);
    console.log("DATA:", data);
    if (id) {
      await api.put(`/users/${id}`, data);
      toast.current.show({
        severity: "Success",
        summary: "Update",
        detail: "User updated successfully",
        life: 5000,
      });
    } else {
      await api.post("/users", data);
       toast.current.show({
        severity: "Success",
        summary: "Added",
        detail: "User added successfully",
        life: 5000,
      });
    }

    navigate("/");
  };

  useEffect(() => {
    if (id) {
      api.get(`/users/${id}`).then((res) => {
        Object.keys(res.data).forEach((key) => {
          setValue(key, res.data[key]);
        });
      });
    }
  }, [id, setValue]);

  return (
    <div>
      <h2>{id ? "Edit User" : "Add user"}</h2>
      <form className="p-fluid" onSubmit={handleSubmit(onSubmit)}>
        <div className="field">
          <label>Name</label>
          <InputText {...register("name")} />
          <small className="p-error">{errors.name?.message} </small>
        </div>

        <div className="field" onSubmit={handleSubmit(onSubmit)}>
          <label>User Name</label>
          <InputText {...register("userName")} />
          <small className="p-error">{errors.userName?.message} </small>
        </div>

        <div className="field">
          <label>Email</label>
          <InputText {...register("email")} />
          <small className="p-error">{errors.email?.message} </small>
        </div>

        <div className="field">
          <label>Age</label>
          <Controller
            name="age"
            control={control}
            render={({ field }) => (
              <InputNumber
                value={field.value}
                onValueChange={(e) => field.onChange(e.value)}
                className={errors.age ? "p-invalid" : ""}
              />
            )}
          />

          <small className="p-error">{errors.age?.message} </small>
        </div>

        <Button type="submit" label="save" icon="pi pi-check" />
      </form>
    </div>
  );
}
