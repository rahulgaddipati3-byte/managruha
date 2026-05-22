from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# SQLite Database Configuration
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///bookings.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)


# Booking Table
class Booking(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    service = db.Column(db.String(100), nullable=False)
    date = db.Column(db.String(50), nullable=False)


# Home Route
@app.route("/")
def home():
    return jsonify({
        "success": True,
        "message": "Backend Running Successfully"
    })


# Create Booking API
@app.route("/book", methods=["POST"])
def create_booking():
    try:
        data = request.get_json()

        if not data:
            return jsonify({
                "success": False,
                "message": "No data received"
            }), 400

        booking = Booking(
            name=data.get("name"),
            email=data.get("email"),
            phone=data.get("phone"),
            service=data.get("service"),
            date=data.get("date")
        )

        db.session.add(booking)
        db.session.commit()

        return jsonify({
            "success": True,
            "message": "Booking Saved Successfully"
        }), 201

    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        }), 500


# Get All Bookings API
@app.route("/bookings", methods=["GET"])
def get_bookings():
    bookings = Booking.query.all()

    output = []

    for booking in bookings:
        output.append({
            "id": booking.id,
            "name": booking.name,
            "email": booking.email,
            "phone": booking.phone,
            "service": booking.service,
            "date": booking.date
        })

    return jsonify(output)


# Create Database Automatically
with app.app_context():
    db.create_all()


if __name__ == "__main__":
    app.run(debug=True)