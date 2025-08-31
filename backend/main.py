from fastapi import FastAPI, HTTPException, Depends
from sqlalchemy.orm import Session
from app import models, schemas, database

# cria tabelas
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI()

# dependency para obter a sessão da BD
def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/games/", response_model=schemas.FootballGameSchema)
def create_game(game: schemas.FootballGameSchema, db: Session = Depends(get_db)):
    db_game = models.FootballGame(**game.dict())
    db.add(db_game)
    db.commit()
    db.refresh(db_game)
    return db_game

@app.get("/games/")
def list_games(db: Session = Depends(get_db)):
    return db.query(models.FootballGame).all()

@app.get("/games/{game_id}")
def get_game(game_id: int, db: Session = Depends(get_db)):
    game = db.query(models.FootballGame).filter(models.FootballGame.id == game_id).first()
    if not game:
        raise HTTPException(status_code=404, detail="Game not found")
    return game