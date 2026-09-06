DO $patch$
DECLARE definition text;
BEGIN
 SELECT pg_get_functiondef('public.app_login(text,text)'::regprocedure) INTO definition;
 IF position('where username = normalized_username' in definition)=0 THEN RAISE EXCEPTION 'unexpected_login_definition'; END IF;
 definition:=replace(definition,'where username = normalized_username','where (username = normalized_username OR (lower(username) = lower(normalized_username) AND (select count(*) from public.local_users candidate where lower(candidate.username)=lower(normalized_username))=1))');
 definition:=replace(definition,'    and active\n  limit 1','    and active\n  order by (username = normalized_username) desc\n  limit 1');
 EXECUTE definition;
END $patch$;
