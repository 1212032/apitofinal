from sqlalchemy import Column, Integer, String, Date
from .database import Base

class FootballGame(Base):
    __tablename__ = "football_games"

    id = Column(Integer, primary_key=True, index=True)
    competition = Column(String, nullable=False)
    country = Column(String, nullable=False)
    team = Column(String, nullable=False)
    date_game = Column(Date, nullable=False)
