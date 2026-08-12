import React from 'react';
import './EventPlanner.css'; // Import CSS file for styling

const EventPlanner = () => {
    return (
        <div className="event-planner-container">
            <header>
                <h1>Welcome to Event Planner</h1>
            </header>
            {/* section for describing the purpose or overview of the app */}
            <section className="description">
                {/* brief introduction or marketing message */}
                <p>
                    Plan and organize your events effortlessly with event planner. From
                    birthdays to corporate meetings, we&apos;ve got you covered.
                </p>
                {/* primary call-to-action button */}
                <button className="get-started-button">Get Started</button>
            </section>

            <section className="event_categories">
            <ul>
                <h2>Social Events:</h2>
                <li>Birthday Parties</li>
                <li>Anniversary celebrations</li>
                <li>Wedding receptions</li>
                <li>Baby showers</li>
                <li>Graduation parties</li>
                <li>Family reunions</li>
            </ul>
            <ul>
                <h2>Entertainment Events:</h2>
                <li>Concerts</li>
                <li>Music</li>
                <li>Movie premieres</li>
                <li>Theater performances</li>
                <li>Comedy shows</li>
                <li>Art exhibitions</li>
                <li>Cultural Events</li>
            </ul>
            <ul>
                <h2>Community Events:</h2>
                <li>Charity galas</li>
                <li>Fundraising events</li>
                <li>Volunteer drives</li>
                <li>Community festivals</li>
                <li>Neighborhood block parties</li>
                <li>Public awareness campaigns</li>
            </ul>
            </section>

            <section className="features">
                <h2>Features</h2>
                <ul>
                    <li>Easy event creation and management</li>
                    <li>Customizable event templates</li>
                    <li>Guest list management</li>
                    <li>Real-time collaboration</li>
                    <li>Reminders and notifications</li>
                </ul>
                
            </section>
            <section className="testimonials">
                <h2>Testimonials</h2>
                <div className="testimonial">
                    <p>&quot;Event Planner has made organizing my social events so much easier!&quot;</p>
                    <p className="author">- elna joy</p>
                </div>
            </section>
                <div className="testimonial">
                <p>&quot;I use Event Planner for all my corporate events. It saves me so much time and effort!&quot;</p>
                <p className="author">- andrea kim</p>

                </div>
            <section className="contact">
                <h2>Contact Us</h2>
                <form>
                    <input type="text" placeholder="Name"/>
                    <input type="email" placeholder="Email"/>
                    <textarea placeholder="Message"></textarea>
                    <button className="submit-button">Send</button>
                </form>

            </section>

        </div>
    );
};

export default EventPlanner;