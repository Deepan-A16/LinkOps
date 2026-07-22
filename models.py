from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from datetime import datetime

Base = declarative_base()

class User(Base):
    __tablename__ = 'users'
    
    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String)
    email = Column(String, unique=True, index=True)
    password = Column(String) # Hashed password (or plain text if we mock for now)
    created_at = Column(DateTime, default=datetime.utcnow)

class Document(Base):
    __tablename__ = 'documents'
    
    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String, index=True)
    category = Column(String, index=True) # e.g., FIR, Evidence, Suspect Profile
    status = Column(String) # e.g., Processed, In Queue
    entities_extracted = Column(String) # Storing as a summary string for now
    upload_time = Column(DateTime, default=datetime.utcnow)

# Database Setup
SQLALCHEMY_DATABASE_URL = "sqlite:///./records.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
