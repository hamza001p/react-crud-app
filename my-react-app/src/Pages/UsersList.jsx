import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Row } from "primereact/row";
import { confirmDialog } from 'primereact/confirmdialog';

import { Button } from "primereact/button";

export default function UsersList({toast}) {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const fetchUsers = async () => {
  console.log("Function Called");
  

  try {
    const response = await api.get("/users");
    console.log(response);
    setUsers(response.data);
  } catch (err) {
    console.log("Error:", err);
  }

  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = (id) =>{
     confirmDialog({
            message: 'Are you sure you want to delete this user?',
            header: 'Delete Confirmation',
            icon: 'pi pi-exclamation-triangle',
            accept: async () => {
              await api.delete(`/users/${id}`)
               toast.current.show({
        severity: "Success",
        summary: "Deleted",
        detail: "User deleted successfully",
        life: 5000,
      });
               fetchUsers();
            },
            
        });

  };

  const actionTemplate=  (rowData) => (
    <>
    <Button icon="pi pi-pencil" 
    className="p-button-sm p-button-warnning mr-2"
     onClick={() => navigate(`/edit/${rowData.id}`)} />
    <Button icon="pi pi-trash" 
    className="p-button-sm p-button-danger"
     onClick={() => deleteUser(rowData.id)}
    />
    </>
  )

  return (
    <div>
      <div className="flex justify-content-between mb-2">
        <h2>All Users</h2>
        <Button
          label="add User"
          icon="pi pi-plus"
          size="small"
          onClick={() => navigate("/add")}
        />
      </div>
      <DataTable
        value={users}
        showGridlines
        stripedRows
        paginator
        rows={5}
        size="small"
        filterDisplay="row"
        tableStyle={{ minWidth: "50rem" }}
      >
        <Column
          field="name"
          header="Name"
          sortable
          filter
          filterPlaceholder="Search by Name"
        ></Column>
        <Column
          field="userName"
          header="UserName"
          sortable
          filter
          filterPlaceholder="Search by UserName"
        ></Column>
        <Column
          field="email"
          header="Email"
          sortable
          filter
          filterPlaceholder="Search by Email"
        ></Column>
        <Column
          field="age"
          header="Age"
          sortable
          filter
          filterPlaceholder="Search by Age"
        ></Column>
        <Column header="Action"
        body={actionTemplate} 
        style={{ width: "13%" }}></Column>
      </DataTable>
    </div>
  );
}
