from pydantic import BaseModel
import datetime

class FootballGameSchema(BaseModel):
    competition: str
    country: str
    team: str
    date_game: datetime.date

    class Config:
        orm_mode = True