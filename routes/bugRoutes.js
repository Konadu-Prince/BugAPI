import { Router } from 'express';
import { 
  createBug, 
  deleteBug, 
  getAllBugs, 
  getBugById, 
  updateBug 
} from '../controller/BugController.js';

const router = Router();

router.post('/', createBug);
router.get('/', getAllBugs);
router.get('/:id', getBugById);
router.put('/:id', updateBug);
router.delete('/:id', deleteBug);

export default router;