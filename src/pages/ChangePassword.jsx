import React, { useState, useEffect } from 'react'
import { fetchUser, updateUser } from '../features/users/UserSlice';
import { useDispatch } from 'react-redux';
import styles from '../layout/AuthLayout/auth.module.scss'
//import { useNavigate } from 'react-router-dom';
const ChangePassword = ({ userList, username, setShowModal }) => {

    const [modalForm, setModalForm] = useState({
        email: "",
        oldPassword: "",
        newPassword: "",
        confirmPassword: ""
    })
    const dispatch = useDispatch();
    //const navigate=useNavigate();

    const [modalErrors, setModalErrors] = useState({
        email: "",
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
        invalid: ""
    })
    // modal form  
    const handleModalChange = (e) => {
        const { name, value } = e.target;
        setModalForm((prev) => ({
            ...prev,
            [name]: value
        }));
        setModalErrors((prev) => ({
            ...prev,
            [name]: "",
            invalid: ""
        }));
    }

    const handleChangePassword = async () => {
        let newErrors = {
            email: "",
            oldPassword: "",
            newPassword: "",
            confirmPassword: "",
            isvalid: ""
        }
        let isValid = true;

        if (!modalForm.oldPassword.trim()) {
            newErrors.oldPassword = "Old password is required";
            isValid = false;
        }
        if (!modalForm.newPassword.trim()) {
            newErrors.newPassword = "New password is required"
            isValid = false;
        }
        if (!modalForm.confirmPassword.trim()) {
            newErrors.confirmPassword = "Confirm password is required"
            isValid = false;
        }
        if (modalForm.newPassword.trim() &&
            modalForm.confirmPassword.trim() &&
            modalForm.newPassword !== modalForm.confirmPassword) {
            newErrors.confirmPassword = "Password do not match";
            isValid = false;
        }
        if (!isValid) {
            setModalErrors(newErrors);
            return;
        }
        const existingUser = userList.find(
            (u) => u.username === username.trim()
        );
        if (!existingUser) {
            setModalErrors((prev) => ({
                ...prev,
                invalid: "User not found"
            }))
            return;
        }
        if (existingUser.password !== modalForm.oldPassword.trim()) {
            setModalErrors((prev) => ({
                ...prev,
                invalid: "Old password is incorrect"
            }))
            return;
        }
        await dispatch(updateUser({
            id: existingUser.id,
            data: {
                password: modalForm.newPassword.trim()
            }

        }));
        alert("Password is updated successfully");
        setShowModal(false);
    }

    useEffect(() => {
        dispatch(fetchUser());
    }, [dispatch]);

    return (
        <form onSubmit={handleChangePassword} styles={`${styles.fullRows}`}>
            {modalErrors.invalid && (
                <p className='text-danger m-0 mb-2'>{modalErrors.invalid}</p>
            )}
            <input type="password" name="oldPassword" value={modalForm.oldPassword}
                onChange={handleModalChange}
                className={`form-control mb-2 ${modalErrors.oldPassword ? "is-invalid" : ""}`}
                placeholder='Enter Old Password'
            />
            {modalErrors.oldPassword && (
                <p className='text-danger m-0 mb-2'>{modalErrors.oldPassword}</p>
            )}

            <input type="password" name="newPassword" value={modalForm.newPassword}
                placeholder='New Password' onChange={handleModalChange}
                className={`form-control mb-2 ${modalErrors.newPassword ? "is-invalid" : ""}`} />
            {modalErrors.newPassword && (
                <p className='text-danger m-0 mb-2'>{modalErrors.newPassword}</p>
            )}

            <input type="password" name="confirmPassword" value={modalForm.confirmPassword}
                placeholder='Enter Confirm Password' onChange={handleModalChange}
                className={`form-control mb-2 ${modalErrors.confirmPassword ? "is-valid" : ""}`}
            />
            {modalErrors.newPassword && (
                <p className='text-danger m-0 mb-2'>{modalErrors.newPassword}</p>
            )}
            <div className='text-end'>
                <button type="button" className='btn btn-primary'
                    onClick={handleChangePassword}>Update Password</button>
                <button type="button" className="btn btn-secondary mx-3" onClick={() => setShowModal(false)}> Close </button>
            </div>

        </form>
    )
}

export default ChangePassword
