import React, { useEffect, useState } from 'react';
import './Profile.css';
import ProgressBar from './ProgressBar';
import { apibaseurl, callApi, imgurl } from '../lib';

const Profile = ({ logout }) => {

    const [data, setData] = useState(null);
    const [isProgress, setIsProgress] = useState(false);

    useEffect(() => {

        const storedtoken = localStorage.getItem("token");

        if (!storedtoken) {
            logout();
            return;
        }

        setIsProgress(true);

        callApi(
            "GET",
            apibaseurl + "/authservice/profile",
            null,
            null,
            loadData,
            storedtoken
        );

    }, []);

    function loadData(res) {

        console.log("API RESPONSE:", res);

        setData(res);
        setIsProgress(false);
    }

    if (isProgress) {
        return <ProgressBar isProgress={true} />;
    }

    if (!data) {
        return <h2>Loading...</h2>;
    }

    // backend returns user object
    const user = data.user || {};

    return (
        <div className='profile'>

            <div className='container'>

                <div className='info'>

                    <img
                        src={imgurl + "user.png"}
                        alt='user'
                    />

                    <div className='info-data'>
                        <label>{user.fullname || "No Name"}</label>
                       <span>
    {
        user.role == 1 ? "User" :
        user.role == 2 ? "Manager" :
        user.role == 3 ? "Admin" :
        "No Role"
    }
</span>
                    </div>

                </div>

                <div className='details'>

                    <div className='grid'>
                        <span>Name</span>
                        <span>{user.fullname || "-"}</span>
                    </div>

                    <div className='grid'>
                        <span>Phone Number</span>
                        <span>{user.phone || "-"}</span>
                    </div>

                    <div className='grid'>
                        <span>Email</span>
                        <span>{user.email || "-"}</span>
                    </div>

                   <div className='grid'>
    <span>Role</span>

    <span>
        {
            user.role == 1 ? "User" :
            user.role == 2 ? "Manager" :
            user.role == 3 ? "Admin" :
            "-"
        }
    </span>
</div>

                </div>

            </div>

            <ProgressBar isProgress={isProgress} />

        </div>
    );
}

export default Profile;