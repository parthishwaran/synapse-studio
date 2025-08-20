import { useState, useEffect, createContext, useContext } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as firebaseSignOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db, isDemo } from '../lib/firebase';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Mock auth for demo
export const useAuthProvider = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isDemo) {
      // Demo mode - check localStorage
      const savedUser = localStorage.getItem('demo-user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
      setLoading(false);
      return;
    }

    // Firebase auth state listener
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Get additional user data from Firestore
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          const userData = userDoc.data();
          
          const user: User = {
            id: firebaseUser.uid,
            email: firebaseUser.email || '',
            name: firebaseUser.displayName || userData?.name || '',
            avatar_url: firebaseUser.photoURL || userData?.avatar_url,
            creative_focus: userData?.creative_focus || [],
            created_at: userData?.created_at || new Date().toISOString(),
          };
          
          setUser(user);
        } catch (error) {
          console.error('Error fetching user data:', error);
          // Fallback to basic user data if Firestore fails
          const user: User = {
            id: firebaseUser.uid,
            email: firebaseUser.email || '',
            name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || '',
            creative_focus: [],
            created_at: new Date().toISOString(),
          };
          setUser(user);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    
    try {
      if (isDemo) {
        // Demo mode
        await new Promise(resolve => setTimeout(resolve, 1000));
        const mockUser: User = {
          id: 'demo-user-id',
          email,
          name: email.split('@')[0],
          creative_focus: ['writing', 'music'],
          created_at: new Date().toISOString(),
        };
        setUser(mockUser);
        localStorage.setItem('demo-user', JSON.stringify(mockUser));
      } else {
        // Firebase auth
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email: string, password: string, name: string) => {
    setLoading(true);
    
    try {
      if (isDemo) {
        // Demo mode
        await new Promise(resolve => setTimeout(resolve, 1000));
        const mockUser: User = {
          id: 'demo-user-id',
          email,
          name,
          creative_focus: [],
          created_at: new Date().toISOString(),
        };
        setUser(mockUser);
        localStorage.setItem('demo-user', JSON.stringify(mockUser));
      } else {
        // Firebase auth
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const firebaseUser = userCredential.user;
        
        // Update display name
        await updateProfile(firebaseUser, { displayName: name });
        
        // Create user document in Firestore
        const userData: Omit<User, 'id'> = {
          email,
          name,
          creative_focus: [],
          created_at: new Date().toISOString(),
        };
        
        await setDoc(doc(db, 'users', firebaseUser.uid), userData);
      }
    } catch (error) {
      console.error('Sign up error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      if (isDemo) {
        setUser(null);
        localStorage.removeItem('demo-user');
      } else {
        await firebaseSignOut(auth);
      }
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  return { user, loading, signIn, signUp, signOut };
};

export { AuthContext };