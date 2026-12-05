/*
   +----------------------------------------------------------------------+
   | PHP Version 7                                                        |
   +----------------------------------------------------------------------+
   | Copyright (c) The PHP Group                                          |
   +----------------------------------------------------------------------+
   | This source file is subject to version 3.01 of the PHP license,      |
   | that is bundled with this package in the file LICENSE, and is        |
   | available through the world-wide-web at the following url:           |
   | http://www.php.net/license/3_01.txt                                  |
   | If you did not receive a copy of the PHP license and are unable to   |
   | obtain it through the world-wide-web, please send a note to          |
   | license@php.net so we can mail you a copy immediately.               |
   +----------------------------------------------------------------------+
   | Author: Wez Furlong <wez@thebrainroom.com>                           |
   +----------------------------------------------------------------------+
 */

#ifndef PHP_WASM_PROC_OPEN_H
#define PHP_WASM_PROC_OPEN_H

#include "php.h"

typedef int php_file_descriptor_t;
typedef pid_t php_process_id_t;

/* Environment block under win32 is a NUL terminated sequence of NUL terminated
 * name=value strings.
 * Under unix, it is an argv style array.
 * */
typedef struct _php_process_env {
	char *envp;
	char **envarray;
} php_process_env_t;

struct php_process_handle {
	php_process_id_t child;
	int npipes;
#if PHP_MAJOR_VERSION >= 7
	zend_resource **pipes;
#else
	void **pipes;
#endif
	char *command;
	int is_persistent;
	php_process_env_t env;
};

extern int js_waitpid(int pid, int *exitcode);
extern int js_process_status(int pid, int *exitcode);
/* args == NULL denotes a shell command. An argument vector must be non-NULL even at length zero. */
extern int js_open_process(const char *command, char **args, int args_length, int **descv, int descv_length, char *cwd, int cwd_length, char **env, int env_length);
extern char *js_create_input_device(int procopen_call_nb);

static int procopen_call_id = 0;

#endif /* PHP_WASM_PROC_OPEN_H */
