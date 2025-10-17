import React from "react";
import { useRoutes } from "react-router-dom"
import {
LandingPage,
NotFound,
AvailabilityCreate, AvailabilityEdit, AvailabilityView, 
Availabilities, 
DoctorCreate, DoctorEdit, DoctorView, 
DoctorList, 
PatientCreate, PatientEdit, PatientView, 
PatientTiles, 
SpecialtySinglePageTable
} from "screens";

const ProjectRoutes = (props) => {
    let element = useRoutes([
        { path: "/HealthNest_UI/html", element: <LandingPage {...props} title="LandingPage" nolistbar={true} /> },
        { path: "*", element: <NotFound /> }, 

                                    { path: "Availabilities/view/:id", element: <AvailabilityView {...props} title="View Availability" /> },
                    { path: "Availabilities/edit/:id", element: <AvailabilityEdit {...props} title="Edit Availability" /> },
                    { path: "Availabilities/create", element: <AvailabilityCreate {...props} title="Create Availability" /> },
                                        { path: "/", element: <Availabilities {...props} title="Availabilities" nolistbar={true} /> },
                                                                                                { path: "Doctors/view/:id", element: <DoctorView {...props} title="View Doctor" /> },
                    { path: "Doctors/edit/:id", element: <DoctorEdit {...props} title="Edit Doctor" /> },
                    { path: "Doctors/create", element: <DoctorCreate {...props} title="Create Doctor" /> },
                                    { path: "Patients/view/:id", element: <PatientView {...props} title="View Patient" /> },
                    { path: "Patients/edit/:id", element: <PatientEdit {...props} title="Edit Patient" /> },
                    { path: "Patients/create", element: <PatientCreate {...props} title="Create Patient" /> },

            { path: "/availabilities1", element: <Availabilities {...props} title="Availabilities" /> },
            { path: "/doctor1/list", element: <DoctorList {...props} title="Doctor List" /> },
            { path: "/patient1/tiles", element: <PatientTiles {...props} title="Patient Tiles" /> },
            { path: "/specialities1", element: <SpecialtySinglePageTable {...props} title="Specialities" /> },
    ]);

  return element;
};

export default ProjectRoutes;