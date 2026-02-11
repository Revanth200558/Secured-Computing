#!/usr/bin/env python3
"""
Cleanup utility for CyberGuard Lab
Removes temporary files, cache, and resets application state
"""

import os
import shutil
import glob
import logging
from pathlib import Path

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

class CyberGuardCleaner:
    """Main cleanup utility class"""
    
    def __init__(self, app_root=None):
        """Initialize cleaner with application root directory"""
        self.app_root = Path(app_root) if app_root else Path(__file__).parent.parent
        self.cleaned_items = []
        
    def clean_pycache(self):
        """Remove Python bytecode cache files"""
        logger.info("Cleaning Python cache files...")
        
        pycache_dirs = list(self.app_root.rglob('__pycache__'))
        pyc_files = list(self.app_root.rglob('*.pyc'))
        pyo_files = list(self.app_root.rglob('*.pyo'))
        
        # Remove __pycache__ directories
        for cache_dir in pycache_dirs:
            try:
                shutil.rmtree(cache_dir)
                self.cleaned_items.append(f"Directory: {cache_dir}")
                logger.debug(f"Removed cache directory: {cache_dir}")
            except Exception as e:
                logger.error(f"Failed to remove {cache_dir}: {e}")
        
        # Remove .pyc and .pyo files
        for pyc_file in pyc_files + pyo_files:
            try:
                pyc_file.unlink()
                self.cleaned_items.append(f"File: {pyc_file}")
                logger.debug(f"Removed bytecode file: {pyc_file}")
            except Exception as e:
                logger.error(f"Failed to remove {pyc_file}: {e}")
        
        logger.info(f"Cleaned {len(pycache_dirs)} cache directories and {len(pyc_files + pyo_files)} bytecode files")
    
    def clean_logs(self):
        """Remove log files"""
        logger.info("Cleaning log files...")
        
        log_patterns = [
            '*.log',
            '*.log.*',
            'logs/*.log',
            'logs/*.txt'
        ]
        
        cleaned_count = 0
        for pattern in log_patterns:
            log_files = list(self.app_root.glob(pattern))
            for log_file in log_files:
                try:
                    log_file.unlink()
                    self.cleaned_items.append(f"Log file: {log_file}")
                    cleaned_count += 1
                    logger.debug(f"Removed log file: {log_file}")
                except Exception as e:
                    logger.error(f"Failed to remove {log_file}: {e}")
        
        logger.info(f"Cleaned {cleaned_count} log files")
    
    def clean_temp_files(self):
        """Remove temporary files"""
        logger.info("Cleaning temporary files...")
        
        temp_patterns = [
            '*.tmp',
            '*.temp',
            '*~',
            '.DS_Store',
            'Thumbs.db',
            '.gitkeep'
        ]
        
        cleaned_count = 0
        for pattern in temp_patterns:
            temp_files = list(self.app_root.rglob(pattern))
            for temp_file in temp_files:
                try:
                    temp_file.unlink()
                    self.cleaned_items.append(f"Temp file: {temp_file}")
                    cleaned_count += 1
                    logger.debug(f"Removed temp file: {temp_file}")
                except Exception as e:
                    logger.error(f"Failed to remove {temp_file}: {e}")
        
        logger.info(f"Cleaned {cleaned_count} temporary files")
    
    def clean_browser_cache(self):
        """Clean any browser cache files that might be created"""
        logger.info("Cleaning browser cache files...")
        
        cache_dirs = [
            'static/.cache',
            'static/cache',
            '.cache'
        ]
        
        cleaned_count = 0
        for cache_dir_name in cache_dirs:
            cache_dir = self.app_root / cache_dir_name
            if cache_dir.exists() and cache_dir.is_dir():
                try:
                    shutil.rmtree(cache_dir)
                    self.cleaned_items.append(f"Cache directory: {cache_dir}")
                    cleaned_count += 1
                    logger.debug(f"Removed cache directory: {cache_dir}")
                except Exception as e:
                    logger.error(f"Failed to remove {cache_dir}: {e}")
        
        logger.info(f"Cleaned {cleaned_count} cache directories")
    
    def clean_simulation_data(self):
        """Clean simulation temporary data"""
        logger.info("Cleaning simulation data...")
        
        sim_dirs = [
            'simulation_data',
            'temp_scans',
            'virtual_lab_data'
        ]
        
        cleaned_count = 0
        for sim_dir_name in sim_dirs:
            sim_dir = self.app_root / sim_dir_name
            if sim_dir.exists() and sim_dir.is_dir():
                try:
                    shutil.rmtree(sim_dir)
                    self.cleaned_items.append(f"Simulation directory: {sim_dir}")
                    cleaned_count += 1
                    logger.debug(f"Removed simulation directory: {sim_dir}")
                except Exception as e:
                    logger.error(f"Failed to remove {sim_dir}: {e}")
        
        logger.info(f"Cleaned {cleaned_count} simulation directories")
    
    def clean_user_sessions(self):
        """Clean any session data files"""
        logger.info("Cleaning session data...")
        
        session_patterns = [
            'flask_session/*',
            'sessions/*',
            '*.session'
        ]
        
        cleaned_count = 0
        for pattern in session_patterns:
            session_files = list(self.app_root.glob(pattern))
            for session_file in session_files:
                try:
                    if session_file.is_file():
                        session_file.unlink()
                    elif session_file.is_dir():
                        shutil.rmtree(session_file)
                    self.cleaned_items.append(f"Session data: {session_file}")
                    cleaned_count += 1
                    logger.debug(f"Removed session data: {session_file}")
                except Exception as e:
                    logger.error(f"Failed to remove {session_file}: {e}")
        
        logger.info(f"Cleaned {cleaned_count} session files")
    
    def clean_development_files(self):
        """Clean development and IDE files"""
        logger.info("Cleaning development files...")
        
        dev_patterns = [
            '.vscode/',
            '.idea/',
            '*.swp',
            '*.swo',
            '*~',
            '.pytest_cache/',
            '.coverage',
            'htmlcov/',
            '.tox/',
            'dist/',
            'build/',
            '*.egg-info/'
        ]
        
        cleaned_count = 0
        for pattern in dev_patterns:
            dev_items = list(self.app_root.rglob(pattern.rstrip('/')))
            for dev_item in dev_items:
                try:
                    if dev_item.is_file():
                        dev_item.unlink()
                    elif dev_item.is_dir():
                        shutil.rmtree(dev_item)
                    self.cleaned_items.append(f"Dev file: {dev_item}")
                    cleaned_count += 1
                    logger.debug(f"Removed dev file: {dev_item}")
                except Exception as e:
                    logger.error(f"Failed to remove {dev_item}: {e}")
        
        logger.info(f"Cleaned {cleaned_count} development files")
    
    def reset_quiz_data(self):
        """Reset quiz data to original state (optional)"""
        logger.info("Checking quiz data integrity...")
        
        questions_file = self.app_root / 'data' / 'questions.json'
        if questions_file.exists():
            try:
                import json
                with open(questions_file, 'r') as f:
                    data = json.load(f)
                
                # Validate questions structure
                if 'questions' in data and len(data['questions']) > 0:
                    logger.info("Quiz data is valid and intact")
                else:
                    logger.warning("Quiz data appears to be corrupted")
                    
            except Exception as e:
                logger.error(f"Error validating quiz data: {e}")
        else:
            logger.warning("Quiz questions file not found")
    
    def clean_all(self, include_dev_files=True, include_logs=True):
        """Run all cleanup operations"""
        logger.info("Starting comprehensive cleanup...")
        
        import time
        start_time = time.time()
        
        try:
            self.clean_pycache()
            self.clean_temp_files()
            self.clean_browser_cache()
            self.clean_simulation_data()
            self.clean_user_sessions()
            
            if include_logs:
                self.clean_logs()
            
            if include_dev_files:
                self.clean_development_files()
            
            self.reset_quiz_data()
            
            end_time = time.time()
            duration = end_time - start_time
            
            logger.info(f"Cleanup completed successfully!")
            logger.info(f"Total items cleaned: {len(self.cleaned_items)}")
            if duration:
                logger.info(f"Cleanup duration: {duration:.2f} seconds")
                
        except Exception as e:
            logger.error(f"Cleanup failed: {e}")
            raise
    
    def get_cleanup_summary(self):
        """Get summary of cleaned items"""
        return {
            'total_items': len(self.cleaned_items),
            'items': self.cleaned_items
        }

def main():
    """Main entry point for cleanup utility"""
    import argparse
    
    parser = argparse.ArgumentParser(description='CyberGuard Lab Cleanup Utility')
    parser.add_argument('--app-root', help='Application root directory')
    parser.add_argument('--no-dev', action='store_true', help='Skip development file cleanup')
    parser.add_argument('--no-logs', action='store_true', help='Skip log file cleanup')
    parser.add_argument('--dry-run', action='store_true', help='Show what would be cleaned without doing it')
    parser.add_argument('--verbose', '-v', action='store_true', help='Enable verbose logging')
    
    args = parser.parse_args()
    
    if args.verbose:
        logging.getLogger().setLevel(logging.DEBUG)
    
    # Initialize cleaner
    cleaner = CyberGuardCleaner(args.app_root)
    
    if args.dry_run:
        logger.info("DRY RUN MODE - No files will be deleted")
        # In a real implementation, we'd simulate the cleanup
        print("Dry run mode not fully implemented - would show cleanup plan")
        return
    
    try:
        # Run cleanup
        cleaner.clean_all(
            include_dev_files=not args.no_dev,
            include_logs=not args.no_logs
        )
        
        # Show summary
        summary = cleaner.get_cleanup_summary()
        print(f"\nCleanup Summary:")
        print(f"Total items cleaned: {summary['total_items']}")
        
        if args.verbose and summary['items']:
            print("\nCleaned items:")
            for item in summary['items'][:10]:  # Show first 10 items
                print(f"  - {item}")
            if len(summary['items']) > 10:
                print(f"  ... and {len(summary['items']) - 10} more items")
        
    except Exception as e:
        logger.error(f"Cleanup failed: {e}")
        return 1
    
    return 0

if __name__ == '__main__':
    exit(main())
