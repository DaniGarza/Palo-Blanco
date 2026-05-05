const TestimonialCard = ({ name, comment }) => {
  return (
    <div className="testimonial-card">
      <div className="stars">⭐⭐⭐⭐⭐</div>

      <p className="comment">
        "{comment}"
      </p>

      <span className="author">— {name}</span>
    </div>
  );
};

export default TestimonialCard;