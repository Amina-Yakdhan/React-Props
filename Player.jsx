import Card from "react-bootstrap/Card";
import PropTypes from "prop-types";

const Player = ({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  imageUrl
}) => {
  return (
    <Card className="player-card">
      <div className="player-image-wrap">
        <Card.Img variant="top" src={imageUrl} className="player-image" />
      </div>

      <Card.Body className="player-body">
        <Card.Title className="player-title">{name}</Card.Title>

        <Card.Text className="player-text">
          <span className="player-label">Team:</span> {team}
        </Card.Text>

        <Card.Text className="player-text">
          <span className="player-label">Nationality:</span> {nationality}
        </Card.Text>

        <Card.Text className="player-text">
          <span className="player-label">Jersey Number:</span> {jerseyNumber}
        </Card.Text>

        <Card.Text className="player-text">
          <span className="player-label">Age:</span> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  imageUrl: "https://via.placeholder.com/300x300"
};

Player.propTypes = {
  name: PropTypes.string,
  team: PropTypes.string,
  nationality: PropTypes.string,
  jerseyNumber: PropTypes.number,
  age: PropTypes.number,
  imageUrl: PropTypes.string
};

export default Player;