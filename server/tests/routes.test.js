const request = require("supertest");

const app = require("../app");

//Fill this with many many tests YAY!! 😜😩

test("all facsters", (done) => {
  request(app)
    .get("/facsters")
    .expect(200)
    .expect("Content-Type", /json/)
    .end((err, res) => {
      if (err) return done(err);
      expect(Array.isArray(res.body)).toBe(true);
      done();
    });
});
test("single facster by firstname", (done) => {
  const name = "Abdullah";
  request(app)
    .get(`/facsters/${name}`)
    .expect(200)
    .expect("Content-Type", /json/)
    .end((err, res) => {
      if (err) return done(err);
      expect(res.body.firstname).toBe("Abdullah");
      done();
    });
});
test("add facster", (done) => {
  const newFacster = {
    firstname: "marwa",
    surname: "tanani",
    cohort: "2025",
  };
  request(app)
    .post("/facster/new")
    .send(newFacster)
    .set("Content-Type", "application/json")
    .expect(201)
    .expect("Content-Type", /json/)
    .end((err, res) => {
      if (err) return done(err);
      expect(res.body.firstname).toBe(newFacster.firstname);
      expect(res.body.surname).toBe(newFacster.surname);
      expect(res.body.cohort).toBe(newFacster.cohort);
      done();
    });
});
test("get hoppy by name", (done) => {
  const name = "Abdullah";

  request(app)
    .get(`/facsters/${name}/hobby`)
    .expect(200)
    .expect("Content-Type", /json/)
    .end((err, res) => {
      if (err) return done(err);
      //expect(res.body).toHaveProperty('hobby');
      expect(res.body.hobby).toBe("late night sql");

      done();
    });
});
test("get superpower by name", (done) => {
  const name = "Abdullah";

  request(app)
    .get(`/facsters/${name}/superpower`)
    .expect(200)
    .expect("Content-Type", /json/)
    .end((err, res) => {
      if (err) return done(err);
      expect(res.body).toHaveProperty("superpower");
      done();
    });
});
