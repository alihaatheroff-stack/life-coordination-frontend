-- 1. Allow deleting a User to automatically delete their Journey data
ALTER TABLE user_journey
DROP CONSTRAINT IF EXISTS user_journey_user_id_fkey,
ADD CONSTRAINT user_journey_user_id_fkey
  FOREIGN KEY (user_id)
  REFERENCES auth.users(id)
  ON DELETE CASCADE;

-- 2. Allow deleting a User to automatically delete their Document logs
ALTER TABLE user_documents
DROP CONSTRAINT IF EXISTS user_documents_user_id_fkey,
ADD CONSTRAINT user_documents_user_id_fkey
  FOREIGN KEY (user_id)
  REFERENCES auth.users(id)
  ON DELETE CASCADE;

-- 3. Allow deleting a User to automatically delete their Admin Role
ALTER TABLE user_roles
DROP CONSTRAINT IF EXISTS user_roles_user_id_fkey,
ADD CONSTRAINT user_roles_user_id_fkey
  FOREIGN KEY (user_id)
  REFERENCES auth.users(id)
  ON DELETE CASCADE;