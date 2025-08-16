import React, { useState } from "react";
// 🔹 CHANGED: Import react-select
import Select from "react-select";
import DateTimePickerExample from "./DateTimePickerExample";
import { Country, State, City } from 'country-state-city';



function Form1() {

    const [user, setUser] = useState({
        dateTime: new Date(), // 🔹 CHANGED: Initialize dateTime state
        name: "",
        email: "",
        contact: "",
        dob: "",
        gender: "",
        country: "",
        state: "",
        city: "",
        residentialStatus: "",
        address: "",
        image: "",
        file: "",
    });
    // Generate country options for react-select
    const countryOptions = Country.getAllCountries().map((country) => ({
        value: country.isoCode,
        label: country.name,
    }));

    // State options depend on selected country
    const stateOptions = user.country
        ? State.getStatesOfCountry(user.country).map((state) => ({
            value: state.isoCode,
            label: state.name,
        }))
        : [];
    // City options depend on selected state
    const cityOptions = user.state
        ? City.getCitiesOfState(user.country, user.state).map((city) => ({
            value: city.name,
            label: city.name,
        }))
        : [];

    const handleInput = (e) => {
        const { name, value } = e.target;
        setUser((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const HandleSubmit = (event) => {
        event.preventDefault();
        // alert(user.name + " " + user.email + " " + user.contact + " " + user.gender+ " "+ user.dob + " " + user.contact + " " + user.city + " " + user.state + " " + user.country + " " + user.residentialStatus + " " + user.address + " "  );
        // // 🔹 CHANGED: Handle form submissio
        // //  n
        alert("name: " + user.name + "\n" +
            "email: " + user.email + "\n" +
            "contact: " + user.contact + "\n" + "Dob: " + user.dob + "\n" +"gender: "+ user.gender + "\n" + "country: " + user.country + "\n" + "state: " + user.state + "\n" + "city: " + user.city + "\n" + "residentialStatus: " + user.residentialStatus + "\n" + "address: " + user.address + "\n" + "image: " + user.image.name + "\n" + "file: " + user.file.name);
    
    };
    // 🔹 CHANGED: Country, State, City options

    return (
        <form className="form1" onSubmit={HandleSubmit}>
            <h1>General Enquiry Form</h1>
            <DateTimePickerExample />
            <br />

            <label htmlFor="name">Name:</label>
            <input
                type="text"
                id="name"
                name="name"
                value={user.name}
                onChange={handleInput}
                required
            />
            <br />

            <label htmlFor="email">Email:</label>
            <input
                type="email"
                id="email"
                name="email"
                value={user.email}
                onChange={handleInput}
                required
            />
            <br />

            <label htmlFor="contact">Contact:</label>
            <input
                type="tel"
                id="contact"
                name="contact"
                value={user.contact}
                maxLength={10}
                onChange={handleInput}
                required
            />
            <br />

            <label htmlFor="dob">Date of Birth:</label>
            <input
                type="date"
                id="dob"
                name="dob"
                value={user.dob}
                onChange={handleInput}
                required
            />
            <br />

            {/* 🔹 CHANGED: Gender as horizontal radio buttons */}
            <label>Gender:</label>
            <div className="gender-options">
                <label>
                    <input
                        type="radio"
                        name="gender"
                        value="male"
                        checked={user.gender === "male"}
                        onChange={handleInput}
                        required
                    />
                    Male
                </label>
                <label>
                    <input
                        type="radio"
                        name="gender"
                        value="female"
                        checked={user.gender === "female"}
                        onChange={handleInput}
                    />
                    Female
                </label>
                <label>
                    <input
                        type="radio"
                        name="gender"
                        value="other"
                        checked={user.gender === "other"}
                        onChange={handleInput}
                    />
                    Other
                </label>
            </div>


            {/* 🔹 CHANGED: Country searchable dropdown */}
            <label>Country:</label>
            <Select
                options={countryOptions}
                value={countryOptions.find((opt) => opt.value === user.country)}
                onChange={(selected) =>
                    setUser({ ...user, country: selected ? selected.value : "", state: "", city: "" }) // reset state & city
                }
                isSearchable={true}
                placeholder="Select a country"
            />
            <br />

            {/* 🔹 CHANGED: State searchable dropdown */}
            <label>State:</label>
            <Select
                options={stateOptions}
                value={stateOptions.find((opt) => opt.value === user.state)}
                onChange={(selected) =>
                    setUser({ ...user, state: selected ? selected.value : "", city: "" }) // reset city
                }
                isSearchable={true}
                placeholder="Select a state"
            />
            <br />

            {/* 🔹 CHANGED: City searchable dropdown */}
            <Select
                options={cityOptions}
                value={cityOptions.find((opt) => opt.value === user.city)}
                onChange={(selected) =>
                    setUser({ ...user, city: selected ? selected.value : "" })
                }
                isSearchable={true}
                placeholder="Select a city"
            />
            <br />

            <label>Residential Status:</label>
            <div className="residential-options">
                <label>
                    <input
                        type="radio"
                        name="residentialStatus"
                        value="residential"
                        checked={user.residentialStatus === "residential"}
                        onChange={handleInput}
                        required
                    />
                    Residential
                </label>
                <label>
                    <input
                        type="radio"
                        name="residentialStatus"
                        value="non-residential"
                        checked={user.residentialStatus === "non-residential"}
                        onChange={handleInput}
                    />
                    Non-Residential
                </label>
            </div>


            <label htmlFor="address">Address:</label>
            <textarea
                id="address"
                name="address"
                title="Please enter a valid address with at least 3 characters."
                value={user.address}
                onChange={(e) => {
                    const words = e.target.value.trim().split(/\s+/);
                    if (words.length <= 30) { // ✅ Word limit check
                        handleInput(e);
                    }
                }}
                required
            ></textarea>
            <p className="word-limit">
                {user.address.trim() === "" ? 0 : user.address.trim().split(/\s+/).length} / 30 words
            </p>
            <label htmlFor="image">Image:</label>
            <input
                type="file"
                name="image"
                accept="image/*"
                onChange={(e) => setUser({ ...user, image: e.target.files[0] })}
                style={{color:"white"}}
            />
            <br />

            <label htmlFor="file">File:</label>
            <input
                type="file"
                name="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => setUser({ ...user, file: e.target.files[0] })}
                style={{color:"white"}}
            />
            <br />

            <button className="btnSubmit" type="submit">Submit</button>
        </form>
    );
}

export default Form1;
