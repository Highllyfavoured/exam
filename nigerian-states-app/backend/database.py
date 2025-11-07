from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker
from sqlalchemy.engine import url
from dotenv import load_dotenv
from pymysql.constants import CLIENT
import os

load_dotenv()

dbuser = os.getenv("dbuser")
dbpassword = os.getenv("dbpassword")
dbhost = os.getenv("dbhost")
dbport = os.getenv("dbport")
dbname = os.getenv("dbname")

db_url = url.make_url(f"mysql+pymysql://{dbuser}:{dbpassword}@{dbhost}:{dbport}/{dbname}")

engine = create_engine(db_url, connect_args={"client_flag": CLIENT.MULTI_STATEMENTS})

session = sessionmaker(bind=engine)

db = session()

sql_query = text("""
    CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
    
    CREATE TABLE IF NOT EXISTS states (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    capital VARCHAR(50) NOT NULL,
    region VARCHAR(20) NOT NULL,
    slogan VARCHAR(200),
    population INT,
    landmarks TEXT
);
        """)

db.execute(sql_query)

